"""The README's practice mode and log options work as written, without a LeetCode account."""

import os
import shlex
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPLAY = Path(__file__).resolve().parent / "replay.py"


class PracticeModeCommands(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.work = Path(scratch.name)
        self.opened = self.work / "opened"
        # The default editor is the platform's opener, which would open a window.
        for name in ("open", "xdg-open"):
            stand_in = self.work / name
            stand_in.write_text(
                f'#!/bin/sh\necho "$1" >> {shlex.quote(str(self.opened))}\n'
            )
            stand_in.chmod(0o755)

    def run_squidleet(self, command, **variables):
        env = {
            "PATH": os.pathsep.join([str(self.work), os.defpath]),
            "HOME": str(self.work),
            # The response cache lives in the temp dir and would outlive the run.
            "TMPDIR": str(self.work),
            # Set, though empty, so that a developer's .env cannot supply them.
            "LEETCODE_SESSION": "",
            "LOG_LEVEL": "",
            "SHOW_DETAILED_LOGS": "",
            "PYTHONIOENCODING": "utf-8",
            **variables,
        }
        return subprocess.run(
            [sys.executable, str(REPLAY), *shlex.split(command)],
            cwd=self.work,
            env=env,
            capture_output=True,
            encoding="utf-8",
            timeout=60,
        )

    def assert_solving(self, command, title, difficulty, slug):
        result = self.run_squidleet(command)
        output = result.stdout + result.stderr
        self.assertIn(f"Problem Selected: {title}\n", output)
        self.assertIn(f"Difficulty: {difficulty}\n", output)
        self.assertIn(f"Watching file: ./solutions/{slug}.py", output)
        solution = (self.work / "solutions" / f"{slug}.py").read_text()
        self.assertIn("class Solution", solution)
        self.assertEqual(self.opened.read_text(), f"./solutions/{slug}.py\n")

    def test_daily(self):
        self.assert_solving(
            "--practice-mode daily", "Bulb Switcher II", "Medium", "bulb-switcher-ii"
        )

    def test_random_skips_paid_problems(self):
        self.assert_solving(
            "--practice-mode random --difficulty medium",
            "Add Two Numbers",
            "Medium",
            "add-two-numbers",
        )

    def test_random_skips_problems_without_the_language(self):
        self.assert_solving(
            "--practice-mode random --difficulty easy",
            "Two Sum",
            "Easy",
            "two-sum",
        )

    def test_study_plan(self):
        self.assert_solving(
            "--practice-mode study-plan --plan-name top-interview-150",
            "Merge Sorted Array",
            "Easy",
            "merge-sorted-array",
        )

    def test_study_plan_uses_the_named_plan(self):
        self.assert_solving(
            "--practice-mode study-plan --plan-name leetcode-75",
            "Merge Strings Alternately",
            "Easy",
            "merge-strings-alternately",
        )

    def test_custom(self):
        self.assert_solving(
            "--practice-mode custom --problems two-sum", "Two Sum", "Easy", "two-sum"
        )

    def test_company_mode_refuses_a_blank_session(self):
        result = self.run_squidleet("--practice-mode company --company-name amazon")
        self.assertIn("Company mode requires an authenticated session.", result.stdout)

    def test_session_argument_reaches_leetcode(self):
        result = self.run_squidleet(
            "--practice-mode custom --problems two-sum --leetcode-session example"
        )
        self.assertIn("cookie LEETCODE_SESSION=example\n", result.stderr)

    # The README's Logs section: each option can be a variable or an argument.

    TWO_SUM = "--practice-mode custom --problems two-sum"

    def test_error_level_hides_ordinary_messages(self):
        for arguments, variables in (
            (" --log-level ERROR", {}),
            ("", {"LOG_LEVEL": "ERROR"}),
        ):
            with self.subTest(arguments=arguments, variables=variables):
                self.opened.unlink(missing_ok=True)
                result = self.run_squidleet(self.TWO_SUM + arguments, **variables)
                self.assertEqual(result.stdout, "")
                self.assertEqual(self.opened.read_text(), "./solutions/two-sum.py\n")

    def test_log_level_argument_beats_the_variable(self):
        result = self.run_squidleet(
            self.TWO_SUM + " --log-level INFO", LOG_LEVEL="ERROR"
        )
        self.assertIn("Problem Selected: Two Sum\n", result.stdout)

    def test_debug_level_adds_debug_messages(self):
        for arguments, variables in (
            (" --log-level DEBUG", {}),
            ("", {"LOG_LEVEL": "debug"}),
        ):
            with self.subTest(arguments=arguments, variables=variables):
                result = self.run_squidleet(self.TWO_SUM + arguments, **variables)
                self.assertRegex(result.stdout, "Cache (hit|miss) for ")

    def test_unknown_log_level_variable_is_refused(self):
        result = self.run_squidleet(self.TWO_SUM, LOG_LEVEL="LOUD")
        self.assertEqual(result.returncode, 1)
        self.assertIn(
            "Invalid log level. Use one of: DEBUG, INFO, WARN, ERROR", result.stdout
        )

    def test_detailed_logs_show_time_and_level(self):
        stamp = r"\[\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d+\]"
        for arguments, variables in (
            (" --show-detailed-logs", {}),
            ("", {"SHOW_DETAILED_LOGS": "True"}),
        ):
            with self.subTest(arguments=arguments, variables=variables):
                result = self.run_squidleet(self.TWO_SUM + arguments, **variables)
                self.assertRegex(
                    result.stdout, stamp + r" \[WARN\] 🔓 Using unauthenticated session"
                )
                self.assertRegex(
                    result.stdout, stamp + r" \[INFO\] ⏳ Timer started for problem"
                )


if __name__ == "__main__":
    unittest.main()

"""The README's practice mode commands run as written, without a LeetCode account."""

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

    def run_squidleet(self, command):
        env = {
            "PATH": os.pathsep.join([str(self.work), os.defpath]),
            "HOME": str(self.work),
            # The response cache lives in the temp dir and would outlive the run.
            "TMPDIR": str(self.work),
            # Set, though empty, so that a developer's .env cannot supply one.
            "LEETCODE_SESSION": "",
            "PYTHONIOENCODING": "utf-8",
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


if __name__ == "__main__":
    unittest.main()

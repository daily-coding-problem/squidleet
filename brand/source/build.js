// Runs SquidLeet's practice modes, then draws brand/banner.png and banner.gif from what they printed.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn, execFileSync } = require("child_process");
const puppeteer = require("puppeteer-core");

const ROOT = path.resolve(__dirname, "../..");
const BRAND = path.join(ROOT, "brand");
const CHROME =
  process.env.CHROME ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "squidleet-banner-"));

const MODES = {
  random: "--practice-mode random",
  study: "--practice-mode study-plan --plan-name top-interview-150",
  custom: "--practice-mode custom --problems two-sum",
  daily: "--practice-mode daily",
};

function installRequirements() {
  const venv = path.join(scratch, "venv");
  execFileSync("uv", ["venv", "--managed-python", "--python", "3.14", venv]);
  const python = path.join(venv, "bin/python");
  execFileSync("uv", [
    "pip", "install", "--python", python,
    "-r", path.join(ROOT, "requirements.txt"),
  ]);
  return python;
}

// One real run with no LeetCode account, ended once it starts watching for edits.
function run(python, name, args) {
  const home = fs.mkdtempSync(path.join(scratch, `${name}-`));
  const opened = path.join(home, "opened");
  // The default editor is the platform's opener, which would open a window.
  for (const opener of ["open", "xdg-open"]) {
    fs.writeFileSync(
      path.join(home, opener),
      `#!/bin/sh\necho "$1" >> '${opened.replace(/'/g, `'\\''`)}'\n`,
      { mode: 0o755 },
    );
  }
  const env = {
    PATH: `${home}:/usr/bin:/bin`,
    HOME: home,
    // SquidLeet caches LeetCode's answers in the temp directory.
    TMPDIR: home,
    // Set, though empty, so that a developer's .env cannot supply one.
    LEETCODE_SESSION: "",
    PYTHONIOENCODING: "utf-8",
    PYTHONUNBUFFERED: "1",
    PYTHONDONTWRITEBYTECODE: "1",
  };

  return new Promise((resolve, reject) => {
    const child = spawn(python, [path.join(ROOT, "main.py"), ...args.split(" ")], {
      cwd: home,
      env,
    });
    let out = "";
    let done = false;
    const finish = (error) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      child.kill();
      if (error) return reject(new Error(`${name}: ${error}\n${out}`));
      resolve(out.replace(/\r/g, ""));
    };
    const read = (chunk) => {
      out += chunk;
      if (!/Watching file: .*\n/.test(out)) return;
      const ok =
        out.includes("unauthenticated session") &&
        out.includes("Problem Selected:") &&
        fs.existsSync(opened);
      finish(ok ? null : "did not reach a solvable problem without an account");
    };
    child.stdout.setEncoding("utf8").on("data", read);
    child.stderr.setEncoding("utf8").on("data", read);
    child.on("close", (code) => finish(`exited ${code} before watching`));
    const timer = setTimeout(() => finish("timed out"), 90000);
  });
}

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const highlight = (text) =>
  escape(text)
    .replace(/(https:\/\/\S+)/g, '<span class="hi">$1</span>')
    .replace(/\*\*\s?([^*]+?)\s?\*\*/g, '<span class="or">**$1**</span>');

function linesFrom(output, start, count) {
  const lines = output.split("\n");
  const first = lines.findIndex((line) => line.startsWith(start));
  if (first < 0) throw new Error(`no line starting "${start}" in:\n${output}`);
  return lines.slice(first, first + count).join("\n");
}

function items(output) {
  const problem = (name) => highlight(linesFrom(output[name], "Selected", 18));
  return [
    {
      label: "Random problem",
      caption: "Draws a random LeetCode problem into your terminal",
      args: MODES.random,
      text: problem("random"),
    },
    {
      label: "Study plan",
      caption: "Picks from a study plan, such as Top Interview 150",
      args: MODES.study,
      text: problem("study"),
    },
    {
      label: "One you choose",
      caption: "Opens the exact problem you name",
      args: MODES.custom,
      text: problem("custom"),
    },
    {
      label: "Your editor",
      caption: "Creates the solution file and opens it in your editor",
      args: MODES.random,
      text:
        highlight(linesFrom(output.random, "🎯 Problem", 2)) +
        "\n\n" +
        highlight(linesFrom(output.random, "📂 Template", 4)),
      fade: false,
    },
    {
      label: "Daily challenge",
      caption: "Fetches LeetCode’s challenge of the day",
      args: MODES.daily,
      text: problem("daily"),
    },
  ];
}

// paper FFCDB8, ink 17121F, violet 5145DD, orange F0A37E on ink.
const css = `
@font-face{font-family:LibreFranklin;src:url(LibreFranklin.ttf);font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1600px;height:800px;background:#FFCDB8;color:#17121F;font-family:LibreFranklin;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.box{position:absolute;inset:0;border:4px solid #17121F}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:108px}
.org{display:flex;align-items:center;gap:20px;font-size:22px;font-weight:500}
.org img{width:58px;height:58px;display:block;margin:-7px}
.name{font-weight:800;font-size:60px;letter-spacing:-.035em;line-height:1.08;margin-top:22px}
.sub{font-size:26px;line-height:1.25;color:#17121F;margin-top:12px;text-wrap:balance}
.rule{height:4px;background:#17121F;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#17121F;padding-left:20px;margin-left:-4px}
.item.on{background:#5145DD;color:#fff;font-weight:700;box-shadow:inset 0 0 0 4px #17121F}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;overflow:hidden;border:2px solid #17121F;background:#17121F}
.bar{height:60px;display:flex;align-items:center;padding:0 24px;font:500 22px 'Geist Mono Variable',monospace;border-bottom:2px solid #3B3366;color:#fff;white-space:pre}
.bar b{color:#A79FF8;font-weight:600}
.body{position:absolute;left:0;right:0;top:60px;bottom:0;overflow:hidden}
.mono{padding:22px 24px;font:400 21.8px/35px 'Geist Mono Variable',monospace;color:#EDEAFB;white-space:pre-wrap;overflow-wrap:anywhere}
.hi{color:#A79FF8}.or{color:#F0A37E}
.fade{position:absolute;left:0;right:0;bottom:0;height:70px;background:linear-gradient(#17121F00,#17121F)}
.entry{position:absolute;left:56px;bottom:48px;display:flex}
.entry i{width:43px;height:43px;margin:0 -4px 0 0;border:4px solid #17121F;background:#fff;font:800 27px/35px LibreFranklin;text-align:center}
.entry i:last-child{background:linear-gradient(#fff,#fff) 50% 78%/52% 4px no-repeat #5145DD}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em}
`;

// `shown` is the share of the window's lines printed so far, for the moving banner.
function page(menu, on, shown) {
  const item = menu[on];
  const lines = item.text.split("\n");
  const text = lines.slice(0, Math.ceil(lines.length * shown)).join("\n");
  const fonts = `<link rel="stylesheet" href="node_modules/@fontsource-variable/geist-mono/index.css">`;
  return `<!doctype html><meta charset=utf8>${fonts}<style>${css}</style><div class="box"></div>
<div class="left"><div class="org"><img src="avatar.png">Daily Coding Problem</div><div class="name">SquidLeet</div><div class="sub">LeetCode practice in your terminal</div><div class="rule"></div>${menu
    .map((entry, i) => `<div class="item${i === on ? " on" : ""}">${entry.label}</div>`)
    .join("")}</div><div class="entry"><i>S</i><i>Q</i><i>U</i><i>I</i><i>D</i><i>L</i><i>E</i><i>E</i><i></i></div>
<div class="win"><div class="bar"><b>$ </b>python3 main.py ${item.args}</div><div class="body"><div class="mono">${text}</div>${
    item.fade === false ? "" : '<div class="fade"></div>'
  }</div></div>
<div class="cap">${item.caption}</div>`;
}

async function draw(menu) {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ["--hide-scrollbars", "--allow-file-access-from-files"],
  });
  const html = path.join(__dirname, ".banner.html");
  try {
    const tab = await browser.newPage();
    await tab.setViewport({ width: 1600, height: 800 });
    const shoot = async (on, shown, file) => {
      fs.writeFileSync(html, page(menu, on, shown));
      await tab.goto(`file://${encodeURI(html)}`, { waitUntil: "load" });
      const problems = await tab.evaluate(async () => {
        await document.fonts.ready;
        const found = [];
        const left = document.querySelector(".left").getBoundingClientRect();
        for (const item of document.querySelectorAll(".item")) {
          if (item.getBoundingClientRect().bottom > left.bottom) found.push("menu too tall");
        }
        const bar = document.querySelector(".bar");
        if (bar.scrollWidth > bar.clientWidth) found.push("command too wide");
        if (document.querySelector(".cap").scrollHeight > 60) found.push("caption wraps");
        return found;
      });
      if (problems.length) throw new Error(`banner state ${on}: ${problems.join(", ")}`);
      await tab.screenshot({ path: file });
    };

    await shoot(0, 1, path.join(BRAND, "banner.png"));

    const frames = [];
    const steps = [[0.12, 0.35], [0.4, 0.3], [0.7, 0.3], [1, 2.1]];
    for (let on = 0; on < menu.length; on++) {
      for (const [shown, seconds] of steps) {
        const name = `${String(frames.length).padStart(3, "0")}.png`;
        await shoot(on, shown, path.join(scratch, name));
        frames.push(`file '${name}'\nduration ${seconds}\n`);
      }
    }
    // ffmpeg's concat list drops the last duration unless the last file is named again.
    frames.push(frames[frames.length - 1].split("\n")[0] + "\n");
    const list = path.join(scratch, "frames.txt");
    fs.writeFileSync(list, frames.join(""));
    execFileSync("ffmpeg", [
      "-y", "-v", "error", "-f", "concat", "-i", list, "-vf",
      "fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle",
      path.join(BRAND, "banner.gif"),
    ]);
  } finally {
    fs.rmSync(html, { force: true });
    await browser.close();
  }
}

(async () => {
  try {
    const python = installRequirements();
    const output = {};
    for (const [name, args] of Object.entries(MODES)) {
      output[name] = await run(python, name, args);
      if (process.env.TRANSCRIPTS) {
        fs.writeFileSync(path.join(process.env.TRANSCRIPTS, `${name}.txt`), output[name]);
      }
    }
    await draw(items(output));
    console.log("Drew brand/banner.png and brand/banner.gif");
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

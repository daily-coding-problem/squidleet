<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> SquidLeet
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="SquidLeet, LeetCode practice in your terminal: a random problem, a study plan, one you choose, your editor, or the daily challenge.">
  </picture>
</p>

<p>
  <a href="main.py"><img src="https://img.shields.io/badge/Python-code-DDD7F4?style=flat-square&labelColor=211B42&logo=python&logoColor=DDD7F4" alt="Written in Python"></a>
  <a href="api"><img src="https://img.shields.io/badge/GraphQL-LeetCode%20data-DDD7F4?style=flat-square&labelColor=211B42&logo=graphql&logoColor=DDD7F4" alt="Reads LeetCode over GraphQL"></a>
  <a href="Dockerfile"><img src="https://img.shields.io/badge/Docker-run-DDD7F4?style=flat-square&labelColor=211B42&logo=docker&logoColor=DDD7F4" alt="Runs in Docker"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-DDD7F4?style=flat-square&labelColor=211B42" alt="Developed and checked with Flox"></a>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Black-format-DDD7F4?style=flat-square&labelColor=211B42" alt="Formatted with Black"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-DDD7F4?style=flat-square&labelColor=211B42" alt="PolyForm Shield 1.0.0 license"></a>
</p>

Squidleet is a command-line LeetCode practice game that allows you to solve LeetCode problems in your terminal. It uses the LeetCode API to fetch problems and submit solutions. You can practice solving problems in your terminal without having to switch between the browser and the terminal.

## Features

- **Daily Challenge Integration**: Fetch and solve the LeetCode Daily Coding Challenge directly from the terminal.
- **Study Plan Mode**: Fetch random problems based on a specific study plan.
- **Random Problem Practice**: Get a randomly selected LeetCode problem to practice.
- **Company Mode**: Fetch random problems asked by a specific company over a given duration (e.g., last 30 days).
- **Specific Problem Mode**: Solve a specific problem by providing its problem slug.
- **Problem Fetching**: Added enhanced fetching capabilities, including filtering based on difficulty (e.g., `easy`, `medium`, `hard`) and more.
- **Submit Solutions**: Users can now directly submit their solutions to LeetCode from the terminal via a `submit_solution` function.
- **Custom Modes**: Support for specific practice workflows like random mode or custom problem-solving mode by providing slugs.
- **Editor Selection**: Integration with multiple editors, allowing configuration via CLI (e.g., `vim`, `nano`, and others).

## How It Works

Squidleet uses the LeetCode API to fetch problems and submit solutions. It provides a command-line interface that allows you to interact with the LeetCode platform without leaving your terminal. You can:

1. Fetch problems based on criteria like difficulty or tags.
2. Solve the **LeetCode Daily Challenge**.
3. Solve **random problems** or specific problems via their unique problem slug or study plan.
4. Write solutions with your preferred code editor and submit them directly from the terminal.
5. Open problem links in your browser if preferred.

Additionally, Squidleet provides an interactive CLI experience with options for configuring your practice workflow.

## Installation and Configuration

You can install `squidleet` using `pip`. It needs Python 3.10 or newer:

```bash
git clone https://github.com/daily-coding-problem/squidleet.git
cd squidleet
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

The `python3` commands below need the virtual environment active. In each new terminal, go back to the `squidleet` folder and run `source .venv/bin/activate` again. In the fish shell, use `source .venv/bin/activate.fish` instead.

## Usage

Squidleet offers multiple modes and configuration options for practicing LeetCode problems effectively, catering to various workflows. Below are commands to get started:

### Daily Challenge Mode

Daily Challenge Mode allows you to fetch and solve the LeetCode Daily Challenge directly from the terminal.

```bash
python3 main.py --practice-mode daily
```

Optional arguments:
- `--open-in-browser`: Opens the challenge in a browser window.
- `--editor`: Open the code editor to write solutions. Supported editors include `default`, `vim`, `nano`, and others. Example usage: `--editor vim`

```text
Welcome to 🦑 SquidLeet!
🔐 Using authenticated session
Selected 📅 Daily Challenge Mode
🎯 Daily Coding Challenge:
📅 Date: 2025-01-19
🎯 Problem Selected: Trapping Rain Water II
✨ Difficulty: Hard
🔗 URL: https://leetcode.com/problems/trapping-rain-water-ii
🏷️ Tags: Array, Breadth-First Search, Heap (Priority Queue), Matrix
📈 Acceptance Rate: 55.04%
...
⏳ You have 45 min minutes to solve the problem. Good luck!
```

### Random Problem Mode

Solve a randomly selected LeetCode problem based on difficulty. Random Practice Mode allows you to solve a randomly selected LeetCode problem. Enhanced difficulty classification includes options such as `easy`, `medium`, `hard`, or a combination (e.g., `--difficulty easy,medium`).

```bash
python3 main.py --practice-mode random --difficulty medium
```

Optional arguments:
- `--difficulty`: Choose between `easy`, `medium`, or `hard` or select multiple using comma-separated list (e.g., `easy,medium`).
- `--open-in-browser`: Opens the problem in a browser window.
- `--editor`: Specify a code editor for writing solutions. Supported editors: `default`, `vim`, `nano`, etc.

```text
Welcome to 🦑 SquidLeet!
🔐 Using authenticated session
Selected 🎲 Random Problem Mode
🎯 Problem Selected: Add Two Numbers
✨ Difficulty: Medium
🔗 URL: https://leetcode.com/problems/add-two-numbers
🏷️ Tags: Linked List, Math, Recursion
📈 Acceptance Rate: 49.85%
...
⏳ You have 45 min minutes to solve the problem. Good luck!
```

### Custom Mode

Custom Modes enable solving specific problems or sets of problems by providing one or multiple problem slugs (e.g., `--problems two-sum,three-sum`).

```bash
python3 main.py --practice-mode custom --problems two-sum
```

Optional arguments:
- `--open-in-browser`: Opens the problem in a browser window.
- `--editor`: Specify the preferred code editor (e.g., `vim`, `nano`). Default is the system-configured default editor.

```text
Welcome to 🦑 SquidLeet!
🔐 Using authenticated session
Selected 🧩 Custom Practice Mode
🎯 Problem Selected: Two Sum
✨ Difficulty: Easy
🔗 URL: https://leetcode.com/problems/two-sum
🏷️ Tags: Array, Hash Table
📈 Acceptance Rate: 54.67%
...
⏳ You have 45 min minutes to solve the problem. Good luck!
```

### Study Plan Mode

Study Plan Mode allows you to fetch random problems based on a specific study plan. You can specify the study plan name to fetch problems from that plan.

```bash
python3 main.py --practice-mode study-plan --plan-name top-interview-150
```

Optional arguments:
- `--open-in-browser`: Opens the problem in a browser window.
- `--editor`: Specify the preferred code editor (e.g., `vim`, `nano`). Default is the system-configured default editor.

```text
Welcome to 🦑 SquidLeet!
🔐 Using authenticated session
Selected 🎯 Study Plan Mode: top-interview-150
🎯 Problem Selected: Game of Life
✨ Difficulty: Medium
🔗 URL: https://leetcode.com/problems/game-of-life
🏷️ Tags: Array, Matrix, Simulation
📈 Acceptance Rate: 70.65%
...
⏳ You have 45 min minutes to solve the problem. Good luck!
```

### Company Mode

Company Mode allows you to fetch random problems asked by a specific company.

⚠️ **Note**: This mode requires the `--leetcode-session` argument to be set with a valid LeetCode session cookie. This is because the company-specific problem data is not available publicly and requires a valid [LeetCode Premium](https://leetcode.com/subscribe) subscription.

```bash
python3 main.py --practice-mode company --company-name microsoft --duration thirty-days
```

Optional arguments:
- `--open-in-browser`: Opens the problem in a browser window.
- `--editor`: Specify the preferred code editor (e.g., `vim`, `nano`). Default is the system-configured default editor.
- `--difficulty`: Choose between `easy`, `medium`, or `hard` or select multiple using comma-separated list (e.g., `easy,medium`).
- `--tags`: Filter problems based on tags. Example usage: `--tags Array,Hash Table`.
- `--duration`: Fetch the problems asked by the company over a given span of time. Valid values: `thirty-days`, `three-months`, `six-months`, `more-than-six-months`, or `all`. Default is `all`.

```text
Welcome to 🦑 SquidLeet!
🔐 Using authenticated session
Selected 👔 Company Mode: Top Questions asked at Microsoft in the last 30 days
🎯 Problem Selected: Maximum Length of a Concatenated String with Unique Characters
✨ Difficulty: Medium
🔗 URL: https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters
🏷️ Tags: Array, String, Backtracking, Bit Manipulation
📈 Acceptance Rate: 54.2%
...
⏳ You have 45 min minutes to solve the problem. Good luck!
```

## Configurations
The daily, random, study plan and custom modes fetch public problems without a LeetCode account. Company mode and submitting solutions need a `LEETCODE_SESSION` cookie, set as an environment variable or passed with `--leetcode-session`.

### `LEETCODE_SESSION` Cookie

#### Extracting `LEETCODE_SESSION`  🍪 Cookie

To obtain the `LEETCODE_SESSION` cookie, follow these steps:

1. **Login to LeetCode**: Open the LeetCode website and log in to your account.
2. **Open Developer Tools**: Press `F12` or right-click and select `Inspect` to bring up the browser's Developer Tools.
3. **Locate Cookies**: In the `Application` tab, expand the `Cookies` section and click on `https://leetcode.com`.
4. **Copy `LEETCODE_SESSION`**: Locate the `LEETCODE_SESSION` cookie in the table and copy its value.

Set the cookie value as an environment variable `.env`:

```bash
LEETCODE_SESSION=<your_session_cookie>
```

### Logs

Squidleet exposes two environment variables for logging:

- `LOG_LEVEL`: Set the log level for the application. Default is `INFO`.
- `SHOW_DETAILED_LOGS`: Enable detailed logs for debugging purposes. Default is `False`.

These can also be set via arguments in the CLI:

```bash
python3 main.py --practice-mode daily --log-level INFO --show-detailed-logs
```

## 🐳 Docker

You can run Squidleet using Docker. Below are the steps to set up and run the application using Docker.

### Build Docker Image

Clone the repository and navigate to the project directory:
```bash
git clone https://github.com/daily-coding-problem/squidleet.git
cd squidleet
```

Build the Docker image:
```bash
docker build -t squidleet .
```

### Run the Docker Container

Run the Docker container with your environment file (`.env`). The file must exist, though the daily, random, study plan and custom modes need no `LEETCODE_SESSION` in it:
```bash
docker run --rm -it --env-file .env squidleet
```

To specify additional options (e.g., modes), append them to the run command:
```bash
docker run --rm -it --env-file .env squidleet --practice-mode daily
```

### Using Docker Compose

If you prefer using Docker Compose, you can create a `docker-compose.yml` file with the following content:

```yaml
version: "3.8"
services:
  squidleet:
    build: .
    environment:
      - LEETCODE_SESSION=<your_session_cookie>
    stdin_open: true
    tty: true
    command: ["--practice-mode", "daily"]
```

To run the container:
```bash
docker-compose up
```

## Testing

The format check and the offline tests run locally with Bellows instead of on GitHub. From a committed branch, run:

```bash
bellows verify --repository daily-coding-problem/squidleet --base origin/master --profile local
```

It tests the whole proposed merge of the branch into `origin/master`, and `black` reads every file in it. The tests in `tests/` run the practice mode commands against recorded public LeetCode responses, with a stand-in for the editor. Fetch `origin/master` first so it is current. Inside the project's Flox environment, `black` 26.10.1 runs under uv's Python 3.14 and must report every file unchanged. The command needs Flox and Bellows installed.

To run only the tests, install `requirements.txt` and run `python3 -m unittest discover -s tests`.

`requirements.txt` holds only what the program needs to run. To run `black` on every commit, install [pre-commit](https://pre-commit.com) separately, then run `pre-commit install`.

What the hosted check did that this does not: it ran on every push and pull request, on an Ubuntu runner, and it showed its result beside each pull request. These checks run only when you run the command, on your own computer.

The LeetCode API tests in `api/test_leetcode_api.py` need network access, so they are not part of this check.

## License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) -- see [LICENSE](LICENSE) for details.

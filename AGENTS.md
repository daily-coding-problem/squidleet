# SquidLeet agent instructions

- Before each push, after committing, run `bellows verify --repository daily-coding-problem/squidleet --base origin/master --profile local` (black 26.10.1 and the offline tests in `tests/`, on uv's Python 3.14, through Flox). It must pass.
- There are no hosted workflows. Do not add `.github/workflows`.
- The LeetCode API tests need network access, so they stay out of the merge check.

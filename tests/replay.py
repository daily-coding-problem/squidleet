"""Run SquidLeet's real entry point with LeetCode answered from recorded responses."""

import json
import os
import random
import sys
import time
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
RECORDED = json.loads((ROOT / "tests/fixtures/leetcode_public.json").read_text())


def answer(session, request, **kwargs):
    body = json.loads(request.body)
    for entry in RECORDED:
        if (
            entry["operationName"] == body["operationName"]
            and entry["variables"] == body["variables"]
        ):
            print(f"replayed {body['operationName']}", file=sys.stderr)
            print(f"cookie {request.headers.get('Cookie')}", file=sys.stderr)
            response = requests.Response()
            response.status_code = 200
            response._content = json.dumps(entry["response"]).encode()
            return response
    raise AssertionError(f"No recorded response for {body}")


def stop_watching(seconds):
    # The watcher waits for an edit forever; its first wait means setup finished.
    sys.exit(0)


requests.Session.send = answer
time.sleep = stop_watching
# The recorded random list holds a paid problem first, so picking first is the hard case.
random.randint = lambda low, high: low

sys.path.insert(0, str(ROOT))
sys.argv[0] = os.fspath(ROOT / "main.py")

import main  # noqa: E402

main.main()

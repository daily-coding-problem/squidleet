import os
from handlers.APIHandler import api
from handlers.CacheHandler import cached_api
from utils.logger import log, LogLevel

from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()


def initialize(cli_options: dict):
    leetcode_session = cli_options.get("leetcode_session") or os.getenv(
        "LEETCODE_SESSION"
    )
    if not leetcode_session:
        log("🔓 Using unauthenticated session", LogLevel.WARN)
        return

    os.environ["LEETCODE_SESSION"] = leetcode_session
    # The shared clients are built on import, before --leetcode-session is read.
    for client in (api, cached_api.api):
        client.session.cookies.set("LEETCODE_SESSION", leetcode_session)
    log("🔐 Using authenticated session", LogLevel.INFO)

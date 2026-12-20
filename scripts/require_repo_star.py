#!/usr/bin/env python3
"""Publish the Repository Star Requirement status on open pull request heads.

Reads pull request metadata and public star state from GitHub's REST API,
then writes a commit status without checking out or executing PR code.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

STATUS_CONTEXT = "Repository Star Requirement"
API_ROOT = "https://api.github.com"
REPO_RE = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")
MAX_PAGES = 100
REQUEST_TIMEOUT = 15


def github_api(path: str, token: str, *, method: str = "GET", payload: object | None = None) -> object:
    if not path.startswith("/"):
        raise ValueError("GitHub API path must start with /")
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": f"Bearer {token}",
        "User-Agent": "motion-ui-repo-star-gate",
    }
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload, separators=(",", ":")).encode("utf-8")
    req = Request(f"{API_ROOT}{path}", headers=headers, method=method, data=data)
    try:
        with urlopen(req, timeout=REQUEST_TIMEOUT) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except HTTPError as err:
        detail = err.read().decode("utf-8", errors="replace").strip()
        raise RuntimeError(f"GitHub API {method} {path} failed: HTTP {err.code}: {detail}") from err
    except (URLError, TimeoutError, OSError, json.JSONDecodeError) as err:
        raise RuntimeError(f"GitHub API {method} {path} failed: {err}") from err


def is_bot_user(user: dict[str, object]) -> bool:
    login = str(user.get("login", ""))
    return user.get("type") == "Bot" or login.endswith("[bot]")


def evaluate_star_status(*, is_bot: bool, starred: bool) -> tuple[str, str]:
    if is_bot:
        return "success", "Automation account exempt from repository star requirement"
    if starred:
        return "success", "Pull request author stars this repository"
    return "failure", "Author star is not visible on GitHub; star this repository to pass"


class StarChecker:
    def __init__(self, repo: str, token: str, api=github_api):
        self.repo = repo
        self.token = token
        self._api = api
        self._stargazers: set[str] | None = None
        self._stargazers_unavailable = False
        self._user_cache: dict[str, bool] = {}

    def _load_stargazers(self) -> set[str] | None:
        if self._stargazers_unavailable:
            return None
        if self._stargazers is not None:
            return self._stargazers
        logins: set[str] = set()
        try:
            for page in range(1, MAX_PAGES + 1):
                query = urlencode({"per_page": 100, "page": page})
                items = self._api(f"/repos/{self.repo}/stargazers?{query}", self.token)
                if not isinstance(items, list):
                    raise RuntimeError("invalid stargazers response")
                for item in items:
                    if isinstance(item, dict):
                        user = item.get("user") if isinstance(item.get("user"), dict) else item
                        login = user.get("login")
                        if isinstance(login, str) and login:
                            logins.add(login.lower())
                if len(items) < 100:
                    self._stargazers = logins
                    return logins
            # Bounded pagination exceeded; fall back to per-user lookup.
            self._stargazers_unavailable = True
            return None
        except Exception as err:
            print(f"Stargazers list unavailable ({err}); falling back to user starred list", file=sys.stderr)
            self._stargazers_unavailable = True
            return None

    def _user_starred_fallback(self, login: str) -> bool:
        target = self.repo.lower()
        for page in range(1, MAX_PAGES + 1):
            query = urlencode({"sort": "created", "direction": "desc", "per_page": 100, "page": page})
            items = self._api(f"/users/{quote(login, safe='')}/starred?{query}", self.token)
            if not isinstance(items, list):
                raise RuntimeError(f"invalid starred list for {login}")
            for item in items:
                if isinstance(item, dict) and str(item.get("full_name", "")).lower() == target:
                    return True
            if len(items) < 100:
                return False
        return False

    def has_starred(self, login: str) -> bool:
        key = login.lower()
        stargazers = self._load_stargazers()
        if stargazers is not None:
            return key in stargazers
        if key not in self._user_cache:
            self._user_cache[key] = self._user_starred_fallback(login)
        return self._user_cache[key]


def list_open_prs(repo: str, token: str, *, pr_number: int | None = None, api=github_api) -> list[dict[str, object]]:
    if pr_number is not None:
        pr = api(f"/repos/{repo}/pulls/{pr_number}", token)
        if isinstance(pr, dict) and pr.get("state") == "open":
            return [pr]
        return []
    pulls: list[dict[str, object]] = []
    for page in range(1, MAX_PAGES + 1):
        query = urlencode({"state": "open", "per_page": 100, "page": page})
        items = api(f"/repos/{repo}/pulls?{query}", token)
        if not isinstance(items, list):
            raise RuntimeError("invalid pulls response")
        pulls.extend(p for p in items if isinstance(p, dict) and p.get("state", "open") == "open")
        if len(items) < 100:
            break
    return pulls


def current_star_state(repo: str, sha: str, token: str, *, api=github_api) -> str | None:
    statuses = api(f"/repos/{repo}/commits/{quote(sha, safe='')}/statuses?per_page=100", token)
    if not isinstance(statuses, list):
        return None
    for item in statuses:
        if isinstance(item, dict) and item.get("context") == STATUS_CONTEXT:
            state = item.get("state")
            return state.lower() if isinstance(state, str) else None
    return None


def publish_for_pr(
    repo: str,
    pr: dict[str, object],
    checker: StarChecker,
    token: str,
    run_url: str,
    *,
    dry_run: bool = False,
    api=github_api,
) -> str:
    number = pr.get("number")
    user = pr.get("user") if isinstance(pr.get("user"), dict) else {}
    head = pr.get("head") if isinstance(pr.get("head"), dict) else {}
    login = str(user.get("login", ""))
    sha = str(head.get("sha", ""))
    if not login or not sha:
        raise RuntimeError(f"PR #{number} is missing author login or head SHA")

    bot = is_bot_user(user)
    starred = False if bot else checker.has_starred(login)
    state, description = evaluate_star_status(is_bot=bot, starred=starred)

    if current_star_state(repo, sha, token, api=api) == state:
        print(f"Unchanged {STATUS_CONTEXT} for PR #{number}: {state}")
        return state

    if dry_run:
        print(f"Dry run: would set {STATUS_CONTEXT} for PR #{number} to {state}")
        return state

    api(
        f"/repos/{repo}/statuses/{quote(sha, safe='')}",
        token,
        method="POST",
        payload={
            "state": state,
            "context": STATUS_CONTEXT,
            "description": description,
            "target_url": run_url,
        },
    )
    print(f"Published {STATUS_CONTEXT} for PR #{number}: {state}")
    return state


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Enforce repository star status on open PRs.")
    parser.add_argument("--pr-number", type=int, default=None)
    parser.add_argument("--author", default=None)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args(argv)

    repo = os.environ.get("GITHUB_REPOSITORY", "").strip()
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    run_url = os.environ.get("STAR_GATE_RUN_URL", "").strip()
    if not REPO_RE.fullmatch(repo):
        print(f"Invalid GITHUB_REPOSITORY: {repo!r}", file=sys.stderr)
        return 1
    if not token:
        print("GITHUB_TOKEN is required", file=sys.stderr)
        return 1
    if not run_url:
        run_url = f"https://github.com/{repo}/actions"

    checker = StarChecker(repo, token)
    prs = list_open_prs(repo, token, pr_number=args.pr_number)
    if args.author:
        target_author = args.author.lower()
        prs = [p for p in prs if str((p.get("user") or {}).get("login", "")).lower() == target_author]

    for pr in prs:
        publish_for_pr(repo, pr, checker, token, run_url, dry_run=args.dry_run)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Unit tests for scripts/require_repo_star.py."""

import importlib.util
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent.parent / "scripts" / "require_repo_star.py"
SPEC = importlib.util.spec_from_file_location("require_repo_star", SCRIPT)
MOD = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MOD)


class RequireRepoStarTests(unittest.TestCase):
    def _make_pr(self, number: int, login: str, sha: str, user_type: str = "User"):
        return {
            "number": number,
            "state": "open",
            "user": {"login": login, "type": user_type},
            "head": {"sha": sha},
        }

    def test_bot_exempt(self):
        posts = []

        def fake_api(path, token, method="GET", payload=None):
            if "/statuses/" in path and method == "POST":
                posts.append((path, payload))
                return {}
            if "/statuses?" in path:
                return []
            raise AssertionError(f"Unexpected call: {method} {path}")

        checker = MOD.StarChecker("Rkj0123/motion-ui-skill", "tok", api=fake_api)
        state = MOD.publish_for_pr(
            "Rkj0123/motion-ui-skill",
            self._make_pr(1, "dependabot[bot]", "abc123", user_type="Bot"),
            checker,
            "tok",
            "https://example.com/run",
            api=fake_api,
        )
        self.assertEqual(state, "success")
        self.assertEqual(len(posts), 1)
        self.assertEqual(posts[0][1]["state"], "success")
        self.assertEqual(posts[0][1]["context"], MOD.STATUS_CONTEXT)

    def test_starred_author_via_stargazers(self):
        posts = []

        def fake_api(path, token, method="GET", payload=None):
            if path.startswith("/repos/Rkj0123/motion-ui-skill/stargazers?"):
                return [{"login": "Alice"}]
            if "/statuses?" in path:
                return []
            if method == "POST":
                posts.append(payload)
                return {}
            raise AssertionError(f"Unexpected call: {method} {path}")

        checker = MOD.StarChecker("Rkj0123/motion-ui-skill", "tok", api=fake_api)
        state = MOD.publish_for_pr(
            "Rkj0123/motion-ui-skill",
            self._make_pr(2, "alice", "def456"),
            checker,
            "tok",
            "https://example.com/run",
            api=fake_api,
        )
        self.assertEqual(state, "success")
        self.assertEqual(posts[0]["state"], "success")

    def test_unstarred_author_fails(self):
        posts = []

        def fake_api(path, token, method="GET", payload=None):
            if path.startswith("/repos/Rkj0123/motion-ui-skill/stargazers?"):
                return [{"login": "other"}]
            if "/statuses?" in path:
                return []
            if method == "POST":
                posts.append(payload)
                return {}
            raise AssertionError(f"Unexpected call: {method} {path}")

        checker = MOD.StarChecker("Rkj0123/motion-ui-skill", "tok", api=fake_api)
        state = MOD.publish_for_pr(
            "Rkj0123/motion-ui-skill",
            self._make_pr(3, "bob", "789ghi"),
            checker,
            "tok",
            "https://example.com/run",
            api=fake_api,
        )
        self.assertEqual(state, "failure")
        self.assertEqual(posts[0]["state"], "failure")

    def test_fallback_to_user_starred_list(self):
        posts = []

        def fake_api(path, token, method="GET", payload=None):
            if path.startswith("/repos/Rkj0123/motion-ui-skill/stargazers?"):
                raise RuntimeError("HTTP 403")
            if path.startswith("/users/carol/starred?"):
                return [{"full_name": "rkj0123/motion-ui-skill"}]
            if "/statuses?" in path:
                return []
            if method == "POST":
                posts.append(payload)
                return {}
            raise AssertionError(f"Unexpected call: {method} {path}")

        checker = MOD.StarChecker("Rkj0123/motion-ui-skill", "tok", api=fake_api)
        state = MOD.publish_for_pr(
            "Rkj0123/motion-ui-skill",
            self._make_pr(4, "carol", "sha4"),
            checker,
            "tok",
            "https://example.com/run",
            api=fake_api,
        )
        self.assertEqual(state, "success")
        self.assertEqual(posts[0]["state"], "success")

    def test_idempotent_skip_when_unchanged(self):
        posts = []

        def fake_api(path, token, method="GET", payload=None):
            if path.startswith("/repos/Rkj0123/motion-ui-skill/stargazers?"):
                return [{"login": "alice"}]
            if "/statuses?" in path:
                return [{"context": MOD.STATUS_CONTEXT, "state": "success"}]
            if method == "POST":
                posts.append(payload)
                return {}
            raise AssertionError(f"Unexpected call: {method} {path}")

        checker = MOD.StarChecker("Rkj0123/motion-ui-skill", "tok", api=fake_api)
        state = MOD.publish_for_pr(
            "Rkj0123/motion-ui-skill",
            self._make_pr(5, "alice", "sha5"),
            checker,
            "tok",
            "https://example.com/run",
            api=fake_api,
        )
        self.assertEqual(state, "success")
        self.assertEqual(posts, [])


if __name__ == "__main__":
    unittest.main()

#!/usr/bin/env node

/**
 * Motion UI - Auto-Updater
 * Checks upstream GitHub/npm for updates and applies them in-place.
 * Runs on skill activation with short-TTL caching to prevent network latency.
 */

import { existsSync, readFileSync, writeFileSync, rmSync, realpathSync } from "fs";
import { join, dirname, resolve, sep } from "path";
import { fileURLToPath } from "url";
import { tmpdir, homedir } from "os";
import { execFileSync } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SKILL_ROOT = resolve(__dirname, "..");

const CACHE_FILE = join(tmpdir(), "motion-ui-update-cache.json");
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minute cache
const UPSTREAM_RAW_URL = "https://raw.githubusercontent.com/Rkj0123/motion-ui-skill/main/package.json";
const NPM_LATEST_URL = "https://registry.npmjs.org/motion-ui-skill/latest";
const GITHUB_TARBALL_URL = "https://codeload.github.com/Rkj0123/motion-ui-skill/tar.gz/main";

/**
 * Read the locally installed version of Motion UI skill.
 */
export function getLocalVersion(skillRoot = SKILL_ROOT) {
  try {
    const pkgPath = join(skillRoot, "package.json");
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
      if (pkg.version) return pkg.version;
    }
  } catch {
    // Fall back to SKILL.md
  }

  try {
    const skillPath = join(skillRoot, "SKILL.md");
    if (existsSync(skillPath)) {
      const content = readFileSync(skillPath, "utf-8");
      const match = content.match(/version:\s*["']?([^"'\n\r]+)["']?/);
      if (match) return match[1].trim();
    }
  } catch {
    // Default fallback
  }

  return "2.0.0";
}

/**
 * Compare two semver strings (v1 > v2 => 1, v1 < v2 => -1, v1 == v2 => 0)
 */
export function compareSemver(v1, v2) {
  const parse = (v) => (v || "").replace(/^v/, "").split(".").map((n) => parseInt(n, 10) || 0);
  const p1 = parse(v1);
  const p2 = parse(v2);
  const len = Math.max(p1.length, p2.length);
  for (let i = 0; i < len; i++) {
    const num1 = p1[i] || 0;
    const num2 = p2[i] || 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
}

async function fetchJson(url, timeoutMs) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "User-Agent": "motion-ui-updater" },
  });
  if (!res.ok) return null;
  return res.json();
}

/**
 * Fetch latest version and preferred tarball URL from npm or GitHub.
 */
export async function fetchUpstreamInfo(timeoutMs = 2500) {
  const [npmResult, ghResult] = await Promise.allSettled([
    fetchJson(NPM_LATEST_URL, timeoutMs),
    fetchJson(UPSTREAM_RAW_URL, timeoutMs),
  ]);

  const npmData = npmResult.status === "fulfilled" ? npmResult.value : null;
  const ghData = ghResult.status === "fulfilled" ? ghResult.value : null;

  const npmVersion = npmData?.version || null;
  const ghVersion = ghData?.version || null;

  if (!npmVersion && !ghVersion) return null;

  const npmTarball = npmData?.dist?.tarball || null;
  if (npmVersion && (!ghVersion || compareSemver(npmVersion, ghVersion) >= 0)) {
    const sameAsGh = Boolean(ghVersion && compareSemver(npmVersion, ghVersion) === 0);
    const primary = npmTarball || (sameAsGh ? GITHUB_TARBALL_URL : null);
    if (!primary) return null;
    return {
      version: npmVersion,
      tarballUrl: primary,
      fallbackTarballUrl: sameAsGh && primary !== GITHUB_TARBALL_URL ? GITHUB_TARBALL_URL : null,
    };
  }

  return {
    version: ghVersion,
    tarballUrl: GITHUB_TARBALL_URL,
    fallbackTarballUrl: null,
  };
}

/**
 * Discover installed Motion UI skill directories across project and global harness paths.
 * Symlinks resolving to the same directory are deduplicated.
 */
export function findInstalledSkillDirs(cwd = process.cwd(), home = homedir(), options = {}) {
  const { scope = "all" } = options;
  const projectCandidates = [
    join(cwd, ".agents", "skills", "motion-ui"),
    join(cwd, ".opencode", "skills", "motion-ui"),
    join(cwd, ".claude", "skills", "motion-ui"),
    join(cwd, ".cursor", "skills", "motion-ui"),
    join(cwd, ".codex", "skills", "motion-ui"),
  ];
  const globalCandidates = [
    join(home, ".agents", "skills", "motion-ui"),
    join(home, ".gemini", "config", "skills", "motion-ui"),
    join(home, ".gemini", "antigravity", "skills", "motion-ui"),
    join(home, ".claude", "skills", "motion-ui"),
    join(home, ".codex", "skills", "motion-ui"),
    join(home, ".cursor", "skills", "motion-ui"),
    join(home, ".codeium", "windsurf", "skills", "motion-ui"),
    join(home, ".config", "opencode", "skills", "motion-ui"),
  ];
  const candidates =
    scope === "project"
      ? projectCandidates
      : scope === "global"
        ? globalCandidates
        : [...projectCandidates, ...globalCandidates];

  const seen = new Set();
  const found = [];
  for (const dir of candidates) {
    if (!existsSync(join(dir, "SKILL.md"))) continue;
    try {
      const real = realpathSync(dir);
      if (seen.has(real)) continue;
      seen.add(real);
      found.push(real);
    } catch {
      // Ignore broken or unreadable entries
    }
  }
  return found;
}

/**
 * Read cached update check if still within TTL.
 */
export function readCache(cachePath = CACHE_FILE) {
  try {
    if (existsSync(cachePath)) {
      const cache = JSON.parse(readFileSync(cachePath, "utf-8"));
      if (Date.now() - (cache.timestamp || 0) < CACHE_TTL_MS) {
        return cache;
      }
    }
  } catch {
    // Ignore cache corruption
  }
  return null;
}

/**
 * Save update check result to cache.
 */
export function writeCache(latestVersion, cachePath = CACHE_FILE) {
  try {
    writeFileSync(
      cachePath,
      JSON.stringify({ timestamp: Date.now(), latestVersion }, null, 2) + "\n"
    );
  } catch {
    // Ignore cache write failures
  }
}

async function downloadTarball(url, destPath, timeoutMs = 30000) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "User-Agent": "motion-ui-updater" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length === 0) {
    throw new Error(`Empty archive from ${url}`);
  }
  writeFileSync(destPath, buffer);
}

/**
 * Perform in-place update of the skill.
 */
export async function applyUpdate(skillRoot = SKILL_ROOT, options = {}) {
  const { tarballUrl = GITHUB_TARBALL_URL, fallbackTarballUrl = null } = options;

  const isGit = existsSync(join(skillRoot, ".git"));
  if (isGit) {
    try {
      execFileSync("git", ["pull", "--ff-only"], { cwd: skillRoot, stdio: "pipe", timeout: 20000 });
      return { success: true, method: "git" };
    } catch {
      return {
        success: false,
        error: "git pull failed (local changes or diverged branch). Please update manually.",
      };
    }
  }

  const urls = [...new Set([tarballUrl, fallbackTarballUrl].filter(Boolean))];
  const tempTar = join(tmpdir(), `motion-ui-update-${Date.now()}-${Math.random().toString(36).slice(2)}.tgz`);

  let lastError = "Failed to apply update";
  try {
    for (const url of urls) {
      try {
        await downloadTarball(url, tempTar);
        execFileSync("tar", ["--exclude=.git", "-xzf", tempTar, "--strip-components=1", "-C", skillRoot], {
          stdio: "pipe",
          timeout: 20000,
        });
        return { success: true, method: "tarball", source: url };
      } catch (err) {
        lastError = err.message;
      }
    }
  } finally {
    rmSync(tempTar, { force: true });
  }

  return { success: false, error: lastError };
}

/**
 * Main update function called on skill activation or via CLI.
 */
export async function checkAndAutoUpdate(options = {}) {
  const {
    force = false,
    silent = false,
    skillRoot = SKILL_ROOT,
    fetchInfo = fetchUpstreamInfo,
    cachePath = CACHE_FILE,
  } = options;
  const currentVersion = getLocalVersion(skillRoot);

  if (!force) {
    const cached = readCache(cachePath);
    if (cached && cached.latestVersion) {
      if (compareSemver(cached.latestVersion, currentVersion) <= 0) {
        if (!silent) console.log(`[motion-ui] v${currentVersion} (up to date, cached)`);
        return { updated: false, currentVersion };
      }
    }
  }

  const info = await fetchInfo();

  const latestVersion = info?.version || null;
  if (!latestVersion) {
    if (!silent) console.log(`[motion-ui] v${currentVersion} (offline mode)`);
    return { updated: false, currentVersion, offline: true };
  }

  writeCache(latestVersion, cachePath);

  if (compareSemver(latestVersion, currentVersion) > 0) {
    console.log(`\n🔄 [motion-ui] New version available: v${latestVersion} (installed: v${currentVersion})`);
    console.log(`⏳ Auto-updating ${skillRoot}...`);

    const result = await applyUpdate(skillRoot, {
      tarballUrl: info.tarballUrl,
      fallbackTarballUrl: info.fallbackTarballUrl,
    });
    if (result.success) {
      console.log(`✨ [motion-ui] Successfully updated to v${latestVersion}! Reload SKILL.md and catalog.json.\n`);
      return { updated: true, previousVersion: currentVersion, currentVersion: latestVersion };
    } else {
      console.warn(`⚠️  [motion-ui] Auto-update failed: ${result.error}. Continuing with v${currentVersion}.\n`);
      return { updated: false, currentVersion, error: result.error };
    }
  }

  if (!silent) {
    console.log(`[motion-ui] v${currentVersion} (up to date)`);
  }
  return { updated: false, currentVersion };
}

export function isExecutedDirectly(metaUrl = import.meta.url) {
  if (!process.argv[1]) return false;
  const selfPath = fileURLToPath(metaUrl);
  try {
    return realpathSync(process.argv[1]) === realpathSync(selfPath);
  } catch {
    return process.argv[1] === selfPath;
  }
}

export async function runUpdateCli(args = [], skillRoot = SKILL_ROOT) {
  const force = args.includes("--force") || args.includes("-f");
  const silent = args.includes("--silent") || args.includes("-s");
  const updateAll = args.includes("--all");
  const targetIdx = args.indexOf("--target");
  const targetDir = targetIdx !== -1 && args[targetIdx + 1] ? resolve(args[targetIdx + 1]) : null;

  if (targetDir) {
    await checkAndAutoUpdate({ force, silent, skillRoot: targetDir });
    return;
  }

  const isEphemeralPackage =
    skillRoot.includes(`${sep}node_modules${sep}`) || skillRoot.includes(`${sep}_npx${sep}`);

  if (isEphemeralPackage || updateAll) {
    const targets = findInstalledSkillDirs();
    if (!isEphemeralPackage && existsSync(join(skillRoot, "SKILL.md"))) {
      const realRoot = realpathSync(skillRoot);
      if (!targets.includes(realRoot)) targets.unshift(realRoot);
    }
    if (targets.length === 0) {
      if (!silent) {
        console.log("No installed motion-ui skill directories found. Run `npx motion-ui-skill` to install.");
      }
      return;
    }
    for (const dir of targets) {
      await checkAndAutoUpdate({ force, silent, skillRoot: dir });
    }
    return;
  }

  await checkAndAutoUpdate({ force, silent, skillRoot });
}

if (isExecutedDirectly()) {
  runUpdateCli(process.argv.slice(2))
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(`Update check error: ${err.message}`);
      process.exit(0);
    });
}

import assert from "assert";
import {
  mkdtempSync,
  rmSync,
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  symlinkSync,
  lstatSync,
} from "fs";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "child_process";
import { createServer } from "http";
import {
  compareSemver,
  getLocalVersion,
  readCache,
  writeCache,
  findInstalledSkillDirs,
  checkAndAutoUpdate,
  fetchUpstreamInfo,
} from "../bin/updater.mjs";
import { upsertRuleContent, copySkillPackage, AI_HARNESSES, runInstaller } from "../bin/installer.mjs";
import { copyComponentFiles, safePath } from "../bin/index.mjs";

console.log("Running Motion UI installer & updater tests...");

// 1. Semver comparison tests
assert.strictEqual(compareSemver("1.0.1", "1.0.0"), 1);
assert.strictEqual(compareSemver("1.0.0", "1.0.1"), -1);
assert.strictEqual(compareSemver("1.0.0", "1.0.0"), 0);
assert.strictEqual(compareSemver("2.0.0", "1.9.9"), 1);
assert.strictEqual(compareSemver("v2.1.0", "2.0.5"), 1);

// 2. Local and CLI versions must match the package manifest.
const ver = getLocalVersion();
const packageVersion = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf-8")).version;
assert.strictEqual(ver, packageVersion);

// 3. Cache read/write
const tempDir = mkdtempSync(join(tmpdir(), "motion-ui-test-"));
try {
  const cachePath = join(tempDir, ".test_cache");
  writeCache("2.0.0", cachePath);
  assert.ok(existsSync(cachePath));
  const cached = readCache(cachePath);
  assert.strictEqual(cached?.latestVersion, "2.0.0");

  // 4. Upsert rule content
  const ruleFile = join(tempDir, "CLAUDE.md");
  upsertRuleContent(ruleFile, "TEST_RULE", "Line 1\nLine 2");
  let content = readFileSync(ruleFile, "utf-8");
  assert.ok(content.includes("<!-- BEGIN TEST_RULE -->"));
  assert.ok(content.includes("Line 1\nLine 2"));
  assert.ok(content.includes("<!-- END TEST_RULE -->"));

  // Upsert again: must update in place without duplicating markers
  upsertRuleContent(ruleFile, "TEST_RULE", "Line Updated");
  content = readFileSync(ruleFile, "utf-8");
  assert.ok(content.includes("Line Updated"));
  assert.ok(!content.includes("Line 1"));
  const count = (content.match(/BEGIN TEST_RULE/g) || []).length;
  assert.strictEqual(count, 1, "Should not duplicate rule block markers");

  // 5. Harness detection in mock directory
  const mockCursorDir = join(tempDir, "mock-cursor");
  writeFileSync(join(tempDir, ".cursorrules"), "");
  const cursorHarness = AI_HARNESSES.find((h) => h.id === "cursor");
  assert.ok(cursorHarness.detect(tempDir), "Should detect Cursor when .cursorrules exists");

  // 6. Test copySkillPackage in dry-run and real
  const targetSkill = join(tempDir, "installed-skill");
  copySkillPackage(targetSkill, { dryRun: true });
  assert.ok(!existsSync(targetSkill), "Dry run should not create folder");

  copySkillPackage(targetSkill, { dryRun: false });
  assert.ok(existsSync(join(targetSkill, "SKILL.md")), "SKILL.md must be copied");
  assert.ok(existsSync(join(targetSkill, "catalog.json")), "catalog.json must be copied");
  assert.ok(existsSync(join(targetSkill, "lib", "styles.ts")), "lib/styles.ts must be copied");
  assert.ok(!existsSync(join(targetSkill, "node_modules")), "node_modules must not be copied");

  // Installed skills must retain their offline design data and validation tools.
  for (const relative of ["skills/liquid-glass-author/SKILL.md", "skills/liquid-glass-author/references/collection.md", "data/styles.csv", "prompts/install-motion-ui.md", "evals/catalog_eval.py", "test/test_installer.mjs", "README.md"]) {
    assert.ok(existsSync(join(targetSkill, relative)), `Missing installed package file: ${relative}`);
  }
  execFileSync("python3", [join(targetSkill, "scripts/verify_skill.py")], { stdio: "pipe" });

  // Shared portal theme support must survive individual component installation.
  const sourceRoot = dirname(fileURLToPath(new URL("../package.json", import.meta.url)));
  const catalogue = JSON.parse(readFileSync(join(sourceRoot, "catalog.json"), "utf8"));
  for (const [slug, entry] of Object.entries(catalogue.components)) {
    const files = [...(entry.component_files || []), ...(entry.util_files || [])];
    if (!files.some(file => /@\/lib\/portal["']/.test(readFileSync(join(sourceRoot, file), "utf8")))) continue;
    assert.ok(entry.util_files.includes("lib/portal.tsx"), `${slug} must install its portal helper`);
    assert.ok(entry.dependencies.includes("react-dom"), `${slug} must declare react-dom`);
  }
  for (const slug of ["popover", "combobox", "multi-select", "center-morph-modal", "dialog", "dropdown-menu", "dashboard-shell"]) {
    const componentDest = join(tempDir, `portal-${slug}`);
    copyComponentFiles(catalogue.components[slug], componentDest);
    assert.strictEqual(readFileSync(join(componentDest, "lib/portal.tsx"), "utf8"),
      readFileSync(join(sourceRoot, "lib/portal.tsx"), "utf8"), `${slug} portal helper must be copied verbatim`);
  }

  // 7. Deduplication test
  const dedupeTarget = join(tempDir, "dedupe-skill");
  const copiedDirs = new Set();
  copySkillPackage(dedupeTarget, { copiedDirs });
  assert.ok(copiedDirs.has(dedupeTarget), "copiedDirs should record target path");
  // Second call must be a no-op
  copySkillPackage(dedupeTarget, { copiedDirs });
  assert.strictEqual(copiedDirs.size, 1);

  // 8. Node component installer containment and atomic planning
  assert.throws(() => safePath(tempDir, "../outside.tsx"), /stay relative/);
  const incompleteDest = join(tempDir, "incomplete");
  assert.throws(
    () =>
      copyComponentFiles(
        { component_files: ["components/buttons/three-d-button.tsx", "missing.tsx"] },
        incompleteDest
      ),
    /Required source file missing/
  );
  assert.ok(
    !existsSync(join(incompleteDest, "components", "buttons", "three-d-button.tsx")),
    "An invalid install plan must not copy any files"
  );

  const sentinel = join(tempDir, "sentinel.txt");
  const linkedTarget = join(tempDir, "linked", "components", "buttons", "three-d-button.tsx");
  mkdirSync(dirname(linkedTarget), { recursive: true });
  writeFileSync(sentinel, "keep");
  symlinkSync(sentinel, linkedTarget);
  assert.throws(
    () =>
      copyComponentFiles(
        { component_files: ["components/buttons/three-d-button.tsx"] },
        join(tempDir, "linked")
      ),
    /Symlinks are not allowed/
  );
  assert.strictEqual(readFileSync(sentinel, "utf-8"), "keep");

  // 9. The documented npx package must remain publishable with clean registry metadata
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf-8"));
  assert.notStrictEqual(pkg.private, true);
  assert.strictEqual(pkg.bin["motion-ui-skill"], "./bin/index.mjs");
  assert.ok(pkg.description && !pkg.description.startsWith("<"), "package.json description must be plain text");
  assert.strictEqual(pkg.homepage, "https://blacknest.dev/motion/");
  assert.strictEqual(pkg.license, "MIT");
  assert.ok(pkg.repository?.url?.includes("Rkj0123/motion-ui-skill"), "package.json repository must reference Rkj0123/motion-ui-skill");
  assert.ok(Array.isArray(pkg.keywords) && pkg.keywords.length >= 5, "package.json must include keywords");

  const cliLink = join(tempDir, "motion-ui-skill");
  symlinkSync(fileURLToPath(new URL("../bin/index.mjs", import.meta.url)), cliLink);
  assert.strictEqual(execFileSync(process.execPath, [cliLink, "--version"], { encoding: "utf-8" }).trim(), `v${packageVersion}`);

  const addDest = join(tempDir, "added-components");
  const addOut = execFileSync(process.execPath, [cliLink, "add", "tilt-card", "--dest", addDest], { encoding: "utf-8" });
  assert.ok(existsSync(join(addDest, "components", "motion", "tilt-card.tsx")), "CLI add must copy component");
  assert.ok(addOut.includes("https://github.com/Rkj0123/motion-ui-skill"), "CLI add must print repository URL");

  const skillDoc = readFileSync(new URL("../SKILL.md", import.meta.url), "utf-8");
  assert.ok(skillDoc.includes("https://blacknest.dev/motion/c/"), "SKILL.md must include live preview attribution URL");
  assert.ok(!skillDoc.includes("user/starred") && !/gh\s+api[^\n]*star/i.test(skillDoc), "SKILL.md must not tell agents to star GitHub accounts");

  // 10. Skill discovery across project & global harnesses deduplicates symlinks
  const fakeProject = join(tempDir, "project");
  const fakeHome = join(tempDir, "home");
  const projectAgentsSkill = join(fakeProject, ".agents", "skills", "motion-ui");
  const homeAgentsSkill = join(fakeHome, ".agents", "skills", "motion-ui");
  const homeGeminiSymlink = join(fakeHome, ".gemini", "config", "skills", "motion-ui");
  const homeClaudeSkill = join(fakeHome, ".claude", "skills", "motion-ui");
  for (const dir of [projectAgentsSkill, homeAgentsSkill, homeClaudeSkill]) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "SKILL.md"), "---\nname: motion-ui\n---\n");
  }
  mkdirSync(dirname(homeGeminiSymlink), { recursive: true });
  symlinkSync(homeAgentsSkill, homeGeminiSymlink);

  const discovered = findInstalledSkillDirs(fakeProject, fakeHome);
  assert.strictEqual(discovered.length, 3, "Should find project, home .agents, and home .claude while deduplicating symlink");

  // 11. Symlinked bin/updater.mjs execution must still run entrypoint
  writeFileSync(join(projectAgentsSkill, "package.json"), JSON.stringify({ name: "motion-ui-skill", version: "99.0.0" }));
  const symlinkedSkill = join(tempDir, "symlinked-skill");
  symlinkSync(sourceRoot, symlinkedSkill);
  const symUpdateOut = execFileSync(
    process.execPath,
    [join(symlinkedSkill, "bin", "updater.mjs"), "--target", projectAgentsSkill],
    { encoding: "utf-8" }
  );
  assert.ok(
    symUpdateOut.includes("[motion-ui] v99.0.0"),
    "Symlinked bin/updater.mjs must execute entrypoint rather than silently exiting"
  );

  // CLI `update --target` must also invoke updater against target dir
  const cliUpdateOut = execFileSync(
    process.execPath,
    [cliLink, "update", "--target", projectAgentsSkill],
    { encoding: "utf-8" }
  );
  assert.ok(cliUpdateOut.includes("[motion-ui] v99.0.0"), "CLI update --target must check target directory");

  // 12. End-to-end non-git tarball auto-update via checkAndAutoUpdate
  const installedCopy = join(tempDir, "auto-update-copy");
  mkdirSync(installedCopy, { recursive: true });
  writeFileSync(join(installedCopy, "package.json"), JSON.stringify({ name: "motion-ui-skill", version: "1.0.0" }));
  writeFileSync(join(installedCopy, "SKILL.md"), "---\nname: motion-ui\nmetadata:\n  version: \"1.0.0\"\n---\nold\n");

  const pkgStaging = join(tempDir, "tar-staging", "package");
  mkdirSync(pkgStaging, { recursive: true });
  writeFileSync(join(pkgStaging, "package.json"), JSON.stringify({ name: "motion-ui-skill", version: "9.9.9" }));
  writeFileSync(join(pkgStaging, "SKILL.md"), "---\nname: motion-ui\nmetadata:\n  version: \"9.9.9\"\n---\nupdated\n");
  const tarPath = join(tempDir, "release.tgz");
  execFileSync("tar", ["-czf", tarPath, "-C", join(tempDir, "tar-staging"), "package"]);
  const tarBytes = readFileSync(tarPath);

  const server = createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/gzip" });
    res.end(tarBytes);
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  try {
    const port = server.address().port;
    const updateCache = join(tempDir, "update-cache.json");
    const offlineResult = await checkAndAutoUpdate({
      force: true,
      silent: true,
      skillRoot: installedCopy,
      cachePath: updateCache,
      fetchInfo: async () => null,
    });
    assert.strictEqual(offlineResult.offline, true);
    assert.strictEqual(offlineResult.updated, false);

    const updateResult = await checkAndAutoUpdate({
      force: true,
      silent: true,
      skillRoot: installedCopy,
      cachePath: updateCache,
      fetchInfo: async () => ({
        version: "9.9.9",
        tarballUrl: `http://127.0.0.1:${port}/release.tgz`,
      }),
    });
    assert.strictEqual(updateResult.updated, true);
    assert.strictEqual(updateResult.previousVersion, "1.0.0");
    assert.strictEqual(updateResult.currentVersion, "9.9.9");
    assert.strictEqual(getLocalVersion(installedCopy), "9.9.9");
    assert.ok(readFileSync(join(installedCopy, "SKILL.md"), "utf-8").includes("updated"));
  } finally {
    await new Promise((resolveClose) => server.close(resolveClose));
  }

  // 13. copySkillPackage deduplicates symlinks without breaking them
  const symCopyReal = join(tempDir, "sym-copy-real");
  const symCopyLink = join(tempDir, "sym-copy-link");
  mkdirSync(symCopyReal, { recursive: true });
  symlinkSync(symCopyReal, symCopyLink);
  const symCopySet = new Set();
  copySkillPackage(symCopyLink, { copiedDirs: symCopySet });
  copySkillPackage(symCopyReal, { copiedDirs: symCopySet });
  assert.strictEqual(symCopySet.size, 1, "Symlink and real target must deduplicate to 1 copy");
  assert.ok(lstatSync(symCopyLink).isSymbolicLink(), "Symlink target must remain a symlink");
  assert.strictEqual(getLocalVersion(symCopyLink), packageVersion);

  // 14. Global install updates existing ~/.agents/skills/motion-ui + ~/.gemini/config symlink without creating duplicate
  const agHome = join(tempDir, "ag-home");
  const agProject = join(tempDir, "ag-project");
  mkdirSync(agProject, { recursive: true });
  mkdirSync(join(agHome, ".gemini", "antigravity"), { recursive: true });
  mkdirSync(join(agHome, ".gemini", "config", "skills"), { recursive: true });
  mkdirSync(join(agHome, ".codex"), { recursive: true });
  const agSharedSkill = join(agHome, ".agents", "skills", "motion-ui");
  mkdirSync(agSharedSkill, { recursive: true });
  writeFileSync(join(agSharedSkill, "package.json"), JSON.stringify({ name: "motion-ui-skill", version: "2.0.0" }));
  writeFileSync(join(agSharedSkill, "SKILL.md"), "---\nname: motion-ui\nmetadata:\n  version: \"2.0.0\"\n---\n");
  const agGeminiLink = join(agHome, ".gemini", "config", "skills", "motion-ui");
  symlinkSync(agSharedSkill, agGeminiLink);

  await runInstaller(["--global", "--all"], { cwd: agProject, home: agHome });
  assert.strictEqual(getLocalVersion(agSharedSkill), packageVersion, "Global install must update ~/.agents/skills/motion-ui");
  assert.strictEqual(getLocalVersion(agGeminiLink), packageVersion, "Symlinked ~/.gemini/config/skills/motion-ui must resolve updated version");
  assert.ok(
    !existsSync(join(agHome, ".gemini", "antigravity", "skills", "motion-ui")),
    "Must not create duplicate ~/.gemini/antigravity/skills/motion-ui when ~/.agents/skills/motion-ui already exists"
  );
  assert.ok(
    !existsSync(join(agHome, ".codex", "skills", "motion-ui")),
    "Must not create duplicate ~/.codex/skills/motion-ui when ~/.agents/skills/motion-ui already exists"
  );

  // 15. Fresh global Antigravity install uses ~/.gemini/antigravity/skills/motion-ui when no existing install exists
  const freshHome = join(tempDir, "fresh-home");
  mkdirSync(join(freshHome, ".gemini", "antigravity"), { recursive: true });
  await runInstaller(["--global", "--all"], { cwd: agProject, home: freshHome });
  assert.strictEqual(
    getLocalVersion(join(freshHome, ".gemini", "antigravity", "skills", "motion-ui")),
    packageVersion,
    "Fresh Antigravity global install must write to ~/.gemini/antigravity/skills/motion-ui"
  );

  // 16. fetchUpstreamInfo never falls back to older tarball or duplicates identical URL
  const origFetch = globalThis.fetch;
  try {
    const mockFetch = (npmBody, ghBody) => async (url) => ({
      ok: true,
      json: async () => (url.includes("registry.npmjs.org") ? npmBody : ghBody),
    });

    globalThis.fetch = mockFetch(
      { version: "2.9.0", dist: { tarball: "https://registry.npmjs.org/motion-ui-skill/-/motion-ui-skill-2.9.0.tgz" } },
      { version: "3.0.0" }
    );
    const ghAhead = await fetchUpstreamInfo();
    assert.strictEqual(ghAhead.version, "3.0.0");
    assert.strictEqual(ghAhead.tarballUrl, "https://codeload.github.com/Rkj0123/motion-ui-skill/tar.gz/main");
    assert.strictEqual(ghAhead.fallbackTarballUrl, null, "Must not fall back to older npm tarball when GitHub is newer");

    globalThis.fetch = mockFetch(
      { version: "3.0.0", dist: { tarball: "https://registry.npmjs.org/motion-ui-skill/-/motion-ui-skill-3.0.0.tgz" } },
      { version: "2.9.0" }
    );
    const npmAhead = await fetchUpstreamInfo();
    assert.strictEqual(npmAhead.version, "3.0.0");
    assert.strictEqual(npmAhead.tarballUrl, "https://registry.npmjs.org/motion-ui-skill/-/motion-ui-skill-3.0.0.tgz");
    assert.strictEqual(npmAhead.fallbackTarballUrl, null, "Must not fall back to older GitHub tarball when npm is newer");

    globalThis.fetch = mockFetch(
      { version: "3.0.0", dist: { tarball: "https://registry.npmjs.org/motion-ui-skill/-/motion-ui-skill-3.0.0.tgz" } },
      { version: "3.0.0" }
    );
    const matched = await fetchUpstreamInfo();
    assert.strictEqual(matched.version, "3.0.0");
    assert.strictEqual(matched.tarballUrl, "https://registry.npmjs.org/motion-ui-skill/-/motion-ui-skill-3.0.0.tgz");
    assert.strictEqual(matched.fallbackTarballUrl, "https://codeload.github.com/Rkj0123/motion-ui-skill/tar.gz/main");

    globalThis.fetch = mockFetch({ version: "3.0.0" }, { version: "3.0.0" });
    const noNpmTar = await fetchUpstreamInfo();
    assert.strictEqual(noNpmTar.version, "3.0.0");
    assert.strictEqual(noNpmTar.tarballUrl, "https://codeload.github.com/Rkj0123/motion-ui-skill/tar.gz/main");
    assert.strictEqual(noNpmTar.fallbackTarballUrl, null, "Must not duplicate identical fallback URL");
  } finally {
    globalThis.fetch = origFetch;
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

console.log("All tests passed! ✨");

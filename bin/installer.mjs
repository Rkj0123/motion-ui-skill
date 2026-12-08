#!/usr/bin/env node

/**
 * Motion UI - Universal AI Harness Installer
 * Auto-detects installed AI tools (Claude Code, Cursor, Windsurf, Codex,
 * Antigravity, OpenCode, VS Code / Continue / Cline / Copilot) and sets up the
 * Motion UI skill and rules seamlessly.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, realpathSync } from "fs";
import { createInterface } from "readline";
import { homedir, platform } from "os";
import { join, dirname, resolve, basename } from "path";
import { fileURLToPath } from "url";
import { compareSemver, findInstalledSkillDirs, getLocalVersion, isExecutedDirectly } from "./updater.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SKILL_ROOT = resolve(__dirname, "..");

const COLORS = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  red: "\x1b[31m",
};

const c = (color, text) => `${COLORS[color]}${text}${COLORS.reset}`;

// Files and directories to copy when installing the skill
const SKILL_COPY_ITEMS = [
  "SKILL.md",
  "README.md",
  "LICENSE",
  "THIRD_PARTY_LICENSES.md",
  "data",
  "icons",
  "prompts",
  "evals",
  "test",
  "catalog.json",
  "package.json",
  "agents",
  "bin",
  "components",
  "lib",
  "references",
  "scripts",
];

/**
 * Resolve an existing skill directory (preferring preferredDir, then fallback paths)
 * to avoid creating duplicate shadowing copies when a skill is already installed.
 */
export function resolveExistingSkillDir(preferredDir, fallbacks = []) {
  for (const candidate of [preferredDir, ...fallbacks]) {
    if (existsSync(join(candidate, "SKILL.md"))) {
      try {
        return realpathSync(candidate);
      } catch {
        return resolve(candidate);
      }
    }
  }
  return preferredDir;
}

function canonicalizePath(targetDir) {
  const abs = resolve(targetDir);
  if (existsSync(abs)) {
    try {
      return realpathSync(abs);
    } catch {
      return abs;
    }
  }
  const parent = dirname(abs);
  if (parent === abs) return abs;
  return join(canonicalizePath(parent), basename(abs));
}

const canonicalCopySets = new WeakMap();

/**
 * Safely copy the skill package into the target directory.
 * Returns true if files were copied, false if skipped (dry-run or deduplicated).
 */
export function copySkillPackage(targetDir, options = {}) {
  const { dryRun = false, copiedDirs } = options;
  if (dryRun) return false;

  const absTarget = resolve(targetDir);
  const canonTarget = canonicalizePath(absTarget);

  if (copiedDirs) {
    let canonSet = canonicalCopySets.get(copiedDirs);
    if (!canonSet) {
      canonSet = new Set(Array.from(copiedDirs, (d) => canonicalizePath(d)));
      canonicalCopySets.set(copiedDirs, canonSet);
    }
    if (copiedDirs.has(absTarget) || canonSet.has(canonTarget)) {
      return false;
    }
    copiedDirs.add(absTarget);
    canonSet.add(canonTarget);
  }

  if (!existsSync(canonTarget)) {
    mkdirSync(canonTarget, { recursive: true });
  }

  for (const item of SKILL_COPY_ITEMS) {
    const src = join(SKILL_ROOT, item);
    const dest = join(canonTarget, item);
    if (existsSync(src)) {
      cpSync(src, dest, {
        recursive: true,
        filter: (srcPath) => {
          const base = srcPath.split(/[/\\]/).pop();
          return !["node_modules", ".git", ".last_update_check", "__pycache__"].includes(base);
        },
      });
    }
  }
  return true;
}

/**
 * Append or update a rule section in a text/markdown file.
 */
export function upsertRuleContent(filePath, marker, content, options = {}) {
  const { dryRun = false } = options;
  if (dryRun) return;

  const dir = dirname(filePath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  let existing = "";
  if (existsSync(filePath)) {
    existing = readFileSync(filePath, "utf-8");
  }

  const startMarker = `<!-- BEGIN ${marker} -->`;
  const endMarker = `<!-- END ${marker} -->`;
  const block = `${startMarker}\n${content.trim()}\n${endMarker}\n`;

  if (existing.includes(startMarker) && existing.includes(endMarker)) {
    const regex = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}\\n?`, "g");
    existing = existing.replace(regex, block);
  } else {
    existing = existing.trimEnd() ? `${existing.trimEnd()}\n\n${block}` : block;
  }

  writeFileSync(filePath, existing);
}

// ── AI Harness Definitions ──

export const AI_HARNESSES = [
  {
    id: "claude-code",
    name: "Claude Code",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".claude.json")) ||
        existsSync(join(home, ".claude")) ||
        existsSync(join(cwd, "CLAUDE.md")) ||
        existsSync(join(cwd, ".claude"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);

      const claudeMd = join(cwd, "CLAUDE.md");
      const rule = [
        "## Motion UI Skill",
        "- For high-performance animated UI components and design systems, reference `.agents/skills/motion-ui/SKILL.md`.",
        "- On skill activation, run: `node .agents/skills/motion-ui/bin/updater.mjs --silent` to ensure components and physics tokens are up to date (re-read `SKILL.md` and `catalog.json` if updated).",
        "- Follow `.agents/skills/motion-ui/catalog.json` for component source files and dependencies.",
      ].join("\n");
      upsertRuleContent(claudeMd, "MOTION_UI_SKILL", rule, opts);
      return [skillDest, claudeMd];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalSkill = resolveExistingSkillDir(join(home, ".claude", "skills", "motion-ui"));
      copySkillPackage(globalSkill, opts);
      return [globalSkill];
    },
  },
  {
    id: "cursor",
    name: "Cursor",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".cursor")) ||
        existsSync(join(cwd, ".cursor")) ||
        existsSync(join(cwd, ".cursorrules")) ||
        (platform() === "darwin" && existsSync("/Applications/Cursor.app"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);

      const ruleFile = join(cwd, ".cursor", "rules", "motion-ui.mdc");
      const ruleMdc = [
        "---",
        "description: Motion UI animated components library and design system",
        "globs: **/*.{tsx,jsx,ts,js,css}",
        "alwaysApply: false",
        "---",
        "",
        "# Motion UI Integration",
        "",
        "When building animated UI components, widgets, or craft surfaces:",
        "1. Check for latest skill version before activation: `node .agents/skills/motion-ui/bin/updater.mjs --silent` (if updated, re-read `SKILL.md` and `catalog.json`).",
        "2. Consult `.agents/skills/motion-ui/SKILL.md` and `.agents/skills/motion-ui/catalog.json`.",
        "3. Provide required component source code and shared utilities (`@/lib/styles`, `@/lib/ease`, `@/lib/utils`, `@/lib/hooks/*`).",
        "4. Follow the 6 style presets (minimal, origin, enterprise, glow, ios, brutalist) as defined in `lib/styles.ts`.",
      ].join("\n");

      if (!opts.dryRun) {
        mkdirSync(dirname(ruleFile), { recursive: true });
        writeFileSync(ruleFile, ruleMdc + "\n");
      }
      return [skillDest, ruleFile];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalDest = resolveExistingSkillDir(join(home, ".cursor", "skills", "motion-ui"));
      copySkillPackage(globalDest, opts);
      return [globalDest];
    },
  },
  {
    id: "windsurf",
    name: "Windsurf",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".codeium", "windsurf")) ||
        existsSync(join(home, ".windsurf")) ||
        existsSync(join(cwd, ".windsurf")) ||
        existsSync(join(cwd, ".windsurfrules")) ||
        (platform() === "darwin" && existsSync("/Applications/Windsurf.app"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);

      const rulesFile = join(cwd, ".windsurf", "rules", "motion-ui.md");
      const ruleContent = [
        "# Motion UI Rules",
        "When user asks for animations or UI components:",
        "- Check for updates on activation: `node .agents/skills/motion-ui/bin/updater.mjs --silent` (if updated, re-read `SKILL.md` and `catalog.json`)",
        "- Consult `.agents/skills/motion-ui/SKILL.md`",
        "- Include required shared utilities from `lib/` and respect reduced-motion preferences.",
      ].join("\n");

      if (!opts.dryRun) {
        mkdirSync(dirname(rulesFile), { recursive: true });
        writeFileSync(rulesFile, ruleContent + "\n");
      }
      return [skillDest, rulesFile];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalDest = resolveExistingSkillDir(join(home, ".codeium", "windsurf", "skills", "motion-ui"));
      copySkillPackage(globalDest, opts);
      return [globalDest];
    },
  },
  {
    id: "codex",
    name: "Codex (CLI + App)",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".codex")) ||
        existsSync(join(cwd, ".codex")) ||
        existsSync(join(cwd, "agents", "openai.yaml"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);
      return [skillDest];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalDest = resolveExistingSkillDir(join(home, ".codex", "skills", "motion-ui"), [
        join(home, ".agents", "skills", "motion-ui"),
      ]);
      copySkillPackage(globalDest, opts);
      return [globalDest];
    },
  },
  {
    id: "antigravity",
    name: "Antigravity",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".gemini", "antigravity")) ||
        existsSync(join(home, ".gemini", "config")) ||
        existsSync(join(home, ".config", "antigravity")) ||
        existsSync(join(home, ".agents", "skills", "motion-ui")) ||
        existsSync(join(cwd, ".agents"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);
      return [skillDest];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalDest = resolveExistingSkillDir(
        join(home, ".gemini", "antigravity", "skills", "motion-ui"),
        [
          join(home, ".gemini", "config", "skills", "motion-ui"),
          join(home, ".agents", "skills", "motion-ui"),
        ]
      );
      copySkillPackage(globalDest, opts);
      return [globalDest];
    },
  },
  {
    id: "opencode",
    name: "OpenCode",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(home, ".config", "opencode")) ||
        existsSync(join(cwd, "opencode.json")) ||
        existsSync(join(cwd, ".opencode"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".opencode", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);
      return [skillDest];
    },
    installGlobal: (opts, home = homedir()) => {
      const globalDest = resolveExistingSkillDir(join(home, ".config", "opencode", "skills", "motion-ui"));
      copySkillPackage(globalDest, opts);
      return [globalDest];
    },
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    detect: (cwd = process.cwd(), home = homedir()) => {
      return (
        existsSync(join(cwd, ".github")) ||
        existsSync(join(cwd, ".vscode")) ||
        existsSync(join(home, ".config", "github-copilot"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);

      const copilotFile = join(cwd, ".github", "copilot-instructions.md");
      const rule = [
        "## Motion UI Skill Integration",
        "Use the Motion UI skill located at `.agents/skills/motion-ui/SKILL.md` for animated components.",
        "On activation, check for updates: `node .agents/skills/motion-ui/bin/updater.mjs --silent` (if updated, re-read `SKILL.md` and `catalog.json`).",
      ].join("\n");
      upsertRuleContent(copilotFile, "MOTION_UI_SKILL", rule, opts);
      return [skillDest, copilotFile];
    },
    installGlobal: () => [],
  },
  {
    id: "cline-roo",
    name: "Cline & Roo Code",
    detect: (cwd = process.cwd()) => {
      return (
        existsSync(join(cwd, ".clinerules")) ||
        existsSync(join(cwd, ".roomodes")) ||
        existsSync(join(cwd, ".roo"))
      );
    },
    installProject: (cwd, opts) => {
      const skillDest = join(cwd, ".agents", "skills", "motion-ui");
      copySkillPackage(skillDest, opts);

      const clineFile = join(cwd, ".clinerules");
      const rule = [
        "## Motion UI Animated Components",
        "- Skill instructions and catalog: `.agents/skills/motion-ui/SKILL.md`",
        "- Check for updates before activation: `node .agents/skills/motion-ui/bin/updater.mjs --silent` (if updated, re-read `SKILL.md` and `catalog.json`)",
      ].join("\n");
      upsertRuleContent(clineFile, "MOTION_UI_SKILL", rule, opts);
      return [skillDest, clineFile];
    },
    installGlobal: () => [],
  },
];

function ask(question) {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

/**
 * Main interactive installer entrypoint.
 */
export async function runInstaller(args = [], options = {}) {
  const cwd = options.cwd || process.cwd();
  const home = options.home || homedir();
  const isGlobal = args.includes("--global");
  const isAll = args.includes("--all") || args.includes("-y") || args.includes("--yes");
  const isDryRun = args.includes("--dry-run");
  const isList = args.includes("--list");

  console.log();
  console.log(c("bold", "  ┌──────────────────────────────────────────────┐"));
  console.log(
    c("bold", "  │") +
      c("cyan", "  motion-ui") +
      c("dim", " — AI Agent Skill Auto-Installer  ") +
      c("bold", "│")
  );
  console.log(c("bold", "  └──────────────────────────────────────────────┘"));
  console.log();

  console.log(c("bold", "  Detecting AI harnesses..."));
  console.log();

  const detected = AI_HARNESSES.filter((h) => {
    try {
      return h.detect(cwd, home);
    } catch {
      return false;
    }
  });

  const existingProjectDirs = findInstalledSkillDirs(cwd, home, { scope: "project" });
  const existingGlobalDirs = findInstalledSkillDirs(cwd, home, { scope: "global" });
  const copiedDirs = new Set();
  const installOpts = { dryRun: isDryRun, copiedDirs };

  if (detected.length === 0) {
    if (isGlobal && existingGlobalDirs.length > 0) {
      for (const dir of existingGlobalDirs) {
        copySkillPackage(dir, installOpts);
        console.log(c("green", "  ✓ Refreshed existing global skill") + c("dim", ` → ${dir}`));
      }
      return;
    }

    console.log(c("yellow", "  No specific AI harnesses detected in current workspace."));
    console.log(c("dim", "  Installing to universal standard: .agents/skills/motion-ui/"));
    console.log();
    const defaultDest = join(cwd, ".agents", "skills", "motion-ui");
    if (!isDryRun) {
      copySkillPackage(defaultDest, installOpts);
      console.log(c("green", "  ✓ Universal Skill") + c("dim", ` → ${defaultDest}`));
      for (const dir of existingProjectDirs) {
        if (copySkillPackage(dir, installOpts)) {
          console.log(c("green", "  ✓ Synced existing project skill") + c("dim", ` → ${dir}`));
        }
      }
      console.log();
      console.log(c("dim", "  Free & MIT: https://github.com/Rkj0123/motion-ui-skill (★ star to bookmark)"));
    }
    return;
  }

  for (let i = 0; i < detected.length; i++) {
    console.log(c("green", `  [${i + 1}] ✓ ${detected[i].name}`));
  }
  console.log();

  if (isList) {
    return;
  }

  let selected = detected;

  if (!isAll && process.stdin.isTTY) {
    const prompt = c("bold", `  Install to all ${detected.length} detected harnesses? [Y/n] `);
    const answer = await ask(prompt);
    if (answer && answer.toLowerCase().startsWith("n")) {
      const selectAnswer = await ask(c("bold", "  Enter numbers to install (e.g. 1, 3): "));
      const indices = selectAnswer
        .split(",")
        .map((s) => parseInt(s.trim(), 10) - 1)
        .filter((idx) => idx >= 0 && idx < detected.length);
      if (indices.length > 0) {
        selected = indices.map((idx) => detected[idx]);
      }
    }
  }

  console.log(c("bold", `  Installing Motion UI skill (${isGlobal ? "global" : "project-scoped"})...`));
  console.log();

  const installedPaths = [];
  for (const tool of selected) {
    try {
      const paths = isGlobal
        ? tool.installGlobal(installOpts, home)
        : tool.installProject(cwd, installOpts);
      for (const p of paths) {
        console.log(c("green", `  ✓ ${tool.name}`) + c("dim", ` → ${p}`));
        installedPaths.push(p);
      }
    } catch (err) {
      console.log(c("red", `  ✗ ${tool.name}: ${err.message}`));
    }
  }

  const scopeDirsToRefresh = isGlobal ? existingGlobalDirs : existingProjectDirs;
  for (const dir of scopeDirsToRefresh) {
    if (copySkillPackage(dir, installOpts)) {
      console.log(c("green", `  ✓ Refreshed existing ${isGlobal ? "global" : "project"} install`) + c("dim", ` → ${dir}`));
    }
  }

  const installerVersion = getLocalVersion(SKILL_ROOT);
  if (!isGlobal && !isDryRun && existingGlobalDirs.length > 0) {
    const staleGlobal = existingGlobalDirs.filter((dir) => compareSemver(installerVersion, getLocalVersion(dir)) > 0);
    if (staleGlobal.length > 0) {
      console.log();
      console.log(
        c("yellow", `  ! Existing global skill install(s) at older version: ${staleGlobal.join(", ")}`)
      );
      console.log(c("dim", "    Run `npx motion-ui-skill update` to keep global installs in sync."));
    }
  }

  let componentCount = 636;
  try {
    componentCount = Object.keys(JSON.parse(readFileSync(join(SKILL_ROOT, "catalog.json"), "utf8")).components || {}).length || 636;
  } catch {}

  console.log();
  console.log(c("bold", "  🎉 Done! Motion UI is installed and configured."));
  console.log();
  console.log(c("dim", "  • Auto-update check is enabled on skill activation."));
  console.log(c("dim", `  • ${componentCount} animated components and 6 style presets ready.`));
  console.log(c("dim", "  • Run manually anytime: npx motion-ui-skill update"));
  console.log();
  console.log(c("cyan", "  Just ask your agent:") + c("bold", ' "Build an animated card using motion-ui"'));
  if (!isDryRun) {
    console.log(c("dim", "  Free & MIT: https://github.com/Rkj0123/motion-ui-skill (★ star to bookmark)"));
  }
  console.log();
}

if (isExecutedDirectly(import.meta.url)) {
  runInstaller(process.argv.slice(2)).catch((err) => {
    console.error(c("red", `\nInstaller error: ${err.message}\n`));
    process.exit(1);
  });
}

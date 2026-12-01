#!/usr/bin/env node
/**
 * dtc-ds — Lightweight zero-dependency CLI for dtc-design-system
 *
 * Commands:
 *   dtc-ds list                                    List all brand themes
 *   dtc-ds audit --theme <id> [--dir .] [--json]   Audit any web project against a brand theme
 *   dtc-ds install-skill [--dir .]                 Install dtc-theme-audit Skill into .agents/skills & .claude/skills
 *   dtc-ds copy-theme <id> [--out ./dtc-theme]     Copy a single framework-agnostic theme (CSS + JSON + guidelines)
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const THEMES_ROOT = path.join(PKG_ROOT, "themes");
const SKILL_SRC = path.join(PKG_ROOT, "skills/dtc-theme-audit");
const AUDIT_SCRIPT = path.join(SKILL_SRC, "scripts/audit-project.mjs");

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dest, ent.name);
    if (ent.isDirectory()) copyDirRecursive(s, d);
    else if (ent.isFile()) fs.copyFileSync(s, d);
  }
}

function readIndex() {
  return JSON.parse(fs.readFileSync(path.join(THEMES_ROOT, "index.json"), "utf8"));
}

function resolveThemeEntry(query) {
  const index = readIndex();
  const q = (query || "").trim().toLowerCase();
  const entry = index.themes.find(
    (t) =>
      t.id.toLowerCase() === q ||
      t.styleSlug.toLowerCase() === q ||
      t.brand.toLowerCase() === q ||
      (t.aliases || []).some((a) => a.toLowerCase() === q),
  );
  if (!entry) {
    const avail = index.themes.map((t) => `${t.id} (${t.styleSlug})`).join(", ");
    console.error(`未找到主题 "${query}"。可用主题：${avail}`);
    process.exit(1);
  }
  return entry;
}

function printHelp() {
  console.log(`dtc-ds — DTC Design System 通用主题与 AI Skill 工具

用法:
  dtc-ds list                                    查看所有内置品牌风格主题
  dtc-ds audit --theme <id> [--dir .] [--json]   按指定品牌风格审计当前网站项目（只读）
  dtc-ds install-skill [--dir .]                 安装 dtc-theme-audit Skill 到当前项目 (.agents/skills & .claude/skills)
  dtc-ds copy-theme <id> [--out ./dtc-theme]     复制单个通用主题包 (tokens.css / tokens.json / guidelines.md)

示例:
  npx dtc-ds list
  npx dtc-ds install-skill
  npx dtc-ds audit --theme maiden-home --dir .
  npx dtc-ds copy-theme epig --out ./src/styles/dtc-theme`);
}

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "-h" || cmd === "--help") {
  printHelp();
  process.exit(0);
}

if (cmd === "list") {
  const index = readIndex();
  console.log("内置品牌风格主题（可通过品牌名或风格名调用）：\n");
  for (const t of index.themes) {
    console.log(`  ${t.id.padEnd(13)} | ${t.styleSlug.padEnd(15)} | ${t.displayName}`);
    console.log(`  ${"".padEnd(13)} | ${t.priceTier.padEnd(15)} | ${t.summary}\n`);
  }
  process.exit(0);
}

if (cmd === "audit") {
  try {
    execFileSync(process.execPath, [AUDIT_SCRIPT, ...args.slice(1)], {
      stdio: "inherit",
    });
  } catch (err) {
    process.exit(err.status || 1);
  }
  process.exit(0);
}

if (cmd === "install-skill") {
  let targetDir = process.cwd();
  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--dir" || args[i] === "-d") targetDir = path.resolve(args[++i] || ".");
  }

  const agentsSkillDest = path.join(targetDir, ".agents/skills/dtc-theme-audit");
  copyDirRecursive(SKILL_SRC, agentsSkillDest);
  // Bundle lightweight themes/ inside the installed skill so it stays self-contained even without node_modules
  copyDirRecursive(THEMES_ROOT, path.join(agentsSkillDest, "themes"));

  // Also create compatible relative symlink under .claude/skills/
  const claudeSkillsDir = path.join(targetDir, ".claude/skills");
  fs.mkdirSync(claudeSkillsDir, { recursive: true });
  const claudeLink = path.join(claudeSkillsDir, "dtc-theme-audit");
  try {
    if (fs.lstatSync(claudeLink)) fs.rmSync(claudeLink, { recursive: true, force: true });
  } catch {
    // does not exist
  }
  fs.symlinkSync("../../.agents/skills/dtc-theme-audit", claudeLink);

  console.log(`已安装 dtc-theme-audit Skill 至：\n  - ${agentsSkillDest}\n  - ${claudeLink} (软链兼容 Claude Code / Cursor / Codex)`);
  console.log(`\n现在可以直接对你的 AI Agent 说：\n  「用 dtc-theme-audit 按 Maiden Home（或 Albany Park / E-pig）风格审计我当前网站并给出改造建议」`);
  process.exit(0);
}

if (cmd === "copy-theme") {
  const themeQuery = args[1];
  if (!themeQuery) {
    console.error("请指定主题名称，例如：dtc-ds copy-theme maiden-home --out ./styles/dtc-theme");
    process.exit(1);
  }
  let outDir = path.resolve(process.cwd(), "dtc-theme");
  for (let i = 2; i < args.length; i++) {
    if (args[i] === "--out" || args[i] === "-o") outDir = path.resolve(args[++i] || "dtc-theme");
  }
  const entry = resolveThemeEntry(themeQuery);
  const srcDir = path.join(THEMES_ROOT, entry.id);
  fs.mkdirSync(outDir, { recursive: true });
  for (const file of ["tokens.css", "tokens.json", "audit-rules.json", "guidelines.md"]) {
    fs.copyFileSync(path.join(srcDir, file), path.join(outDir, file));
  }
  console.log(`已复制主题「${entry.displayName}」至：${outDir}`);
  console.log(`包含：tokens.css / tokens.json / audit-rules.json / guidelines.md`);
  process.exit(0);
}

console.error(`未知命令：${cmd}`);
printHelp();
process.exit(1);

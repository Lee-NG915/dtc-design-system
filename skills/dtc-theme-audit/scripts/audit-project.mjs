#!/usr/bin/env node
/**
 * Zero-dependency universal project auditor for dtc-design-system themes.
 * Works across Shopify Liquid, Next.js, Tailwind CSS, React, Vue/Nuxt, Astro, and Vanilla HTML/CSS.
 *
 * Usage:
 *   node audit-project.mjs --theme maiden-home [--dir .] [--json]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".agents",
  ".claude",
  ".cursor",
  ".next",
  ".nuxt",
  ".astro",
  "dist",
  "build",
  "out",
  "storybook-static",
  "coverage",
  ".cache",
  ".turbo",
  ".vercel",
  ".netlify",
]);

const CODE_EXTS = new Set([
  ".html",
  ".htm",
  ".liquid",
  ".jsx",
  ".tsx",
  ".vue",
  ".astro",
  ".svelte",
]);

const STYLE_EXTS = new Set([".css", ".scss", ".sass", ".less"]);

function parseArgs(argv) {
  const opts = { theme: "", dir: process.cwd(), json: false, themesDir: "" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--theme" || a === "-t") opts.theme = argv[++i] || "";
    else if (a === "--dir" || a === "-d") opts.dir = path.resolve(argv[++i] || ".");
    else if (a === "--themes-dir") opts.themesDir = path.resolve(argv[++i] || "");
    else if (a === "--json") opts.json = true;
  }
  return opts;
}

function findThemesRoot(explicitDir, projectDir) {
  const candidates = [
    explicitDir,
    path.resolve(__dirname, "../themes"),
    path.resolve(__dirname, "../../../themes"),
    path.resolve(projectDir, "node_modules/dtc-design-system/themes"),
    path.resolve(projectDir, "themes"),
  ].filter(Boolean);

  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "index.json"))) return dir;
  }
  throw new Error(
    `无法找到 themes/index.json。请确认已安装 dtc-design-system 或通过 --themes-dir 指定目录。`,
  );
}

function resolveTheme(themesRoot, query) {
  const index = JSON.parse(fs.readFileSync(path.join(themesRoot, "index.json"), "utf8"));
  if (!query) {
    return { index, entry: null };
  }
  const q = query.trim().toLowerCase();
  const entry = index.themes.find(
    (t) =>
      t.id.toLowerCase() === q ||
      t.styleSlug.toLowerCase() === q ||
      t.brand.toLowerCase() === q ||
      (t.aliases || []).some((al) => al.toLowerCase() === q),
  );
  if (!entry) {
    const available = index.themes.map((t) => `${t.id} (${t.displayName})`).join(", ");
    throw new Error(`未找到主题 "${query}"。可选主题：${available}`);
  }
  const dir = path.join(themesRoot, entry.id);
  return {
    index,
    entry,
    tokens: JSON.parse(fs.readFileSync(path.join(dir, "tokens.json"), "utf8")),
    rules: JSON.parse(fs.readFileSync(path.join(dir, "audit-rules.json"), "utf8")),
    guidelinesPath: path.join(dir, "guidelines.md"),
    tokensCssPath: path.join(dir, "tokens.css"),
  };
}

function walkFiles(rootDir, maxFiles = 1500) {
  const files = [];
  function walk(current) {
    if (files.length >= maxFiles) return;
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (files.length >= maxFiles) break;
      if (ent.isDirectory()) {
        if (!IGNORED_DIRS.has(ent.name)) walk(path.join(current, ent.name));
      } else if (ent.isFile()) {
        files.push(path.join(current, ent.name));
      }
    }
  }
  walk(rootDir);
  return files;
}

function detectStack(projectDir, allFiles) {
  const stacks = [];
  const rels = new Set(allFiles.map((f) => path.relative(projectDir, f)));
  const pkgPath = path.join(projectDir, "package.json");
  let pkg = null;
  if (fs.existsSync(pkgPath)) {
    try {
      pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    } catch {
      pkg = null;
    }
  }
  const deps = { ...(pkg?.dependencies || {}), ...(pkg?.devDependencies || {}) };

  const hasLiquid =
    rels.has("layout/theme.liquid") ||
    rels.has("config/settings_schema.json") ||
    allFiles.some((f) => f.endsWith(".liquid"));
  if (hasLiquid) stacks.push("shopify-liquid");
  if (deps.next || [...rels].some((r) => /^next\.config\./.test(r))) stacks.push("nextjs");
  if (deps.nuxt || [...rels].some((r) => /^nuxt\.config\./.test(r))) stacks.push("nuxt");
  else if (deps.vue) stacks.push("vue");
  if (deps.astro || [...rels].some((r) => /^astro\.config\./.test(r))) stacks.push("astro");
  if (deps.react && !stacks.includes("nextjs")) stacks.push("react");
  if (deps.tailwindcss || [...rels].some((r) => /^tailwind\.config\./.test(r))) {
    const twVer = String(deps.tailwindcss || "");
    stacks.push(twVer.includes("4") ? "tailwind-v4" : "tailwind");
  }
  if (stacks.length === 0) stacks.push("vanilla-html-css");
  return { stacks, hasGit: fs.existsSync(path.join(projectDir, ".git")) };
}

function normalizeHex(raw) {
  const h = raw.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(h)) {
    return `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
  }
  if (/^#[0-9a-f]{6}$/.test(h)) return h;
  return null;
}

function isNeonOrElectric(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  // Bright saturated electric blues/indigos/neons (e.g. #4A4AF4, #00FF88, #FF00FF)
  const isElectricBlue = b > 0.72 && (b - g) > 0.35 && sat > 0.62;
  const isNeonMagentaOrGreen = sat > 0.85 && max > 0.85 && (g > 0.8 || (r > 0.8 && b > 0.7));
  return isElectricBlue || isNeonMagentaOrGreen;
}

function auditProject(projectDir, themeBundle) {
  const allFiles = walkFiles(projectDir);
  const { stacks, hasGit } = detectStack(projectDir, allFiles);

  const fontFamilies = new Set();
  const googleFontLinks = [];
  const multiH1Files = [];
  const emptyH1Files = [];
  const hexCounts = new Map();
  const neonHexes = new Set();
  const radiiSet = new Set();
  const importantFiles = [];
  let totalImportant = 0;
  let totalImg = 0;
  let missingAltImg = 0;
  const popupSuspects = [];

  for (const abs of allFiles) {
    const ext = path.extname(abs).toLowerCase();
    if (!CODE_EXTS.has(ext) && !STYLE_EXTS.has(ext)) continue;
    let content;
    try {
      const stat = fs.statSync(abs);
      if (stat.size > 512 * 1024) continue;
      content = fs.readFileSync(abs, "utf8");
    } catch {
      continue;
    }
    const rel = path.relative(projectDir, abs);

    // 1. Webfonts detection
    for (const m of content.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s)>]+)/gi)) {
      googleFontLinks.push({ file: rel, query: m[1].slice(0, 120) });
      for (const fm of m[1].matchAll(/family=([^:&+][^:&]*)/gi)) {
        fontFamilies.add(decodeURIComponent(fm[1]).replace(/\+/g, " ").trim());
      }
    }
    for (const m of content.matchAll(/@font-face\s*\{[^}]*font-family\s*:\s*['"]?([^;'"]+)['"]?/gis)) {
      fontFamilies.add(m[1].trim());
    }
    for (const m of content.matchAll(/from\s+['"]next\/font\/(?:google|local)['"]/g)) {
      const line = content.slice(Math.max(0, m.index - 80), m.index + 40);
      const im = line.match(/import\s*\{([^}]+)\}/);
      if (im) {
        im[1]
          .split(",")
          .map((s) => s.trim().replace(/_/g, " "))
          .filter(Boolean)
          .forEach((f) => fontFamilies.add(f));
      }
    }

    // 2. Headings & <img> alt in markup files
    if (CODE_EXTS.has(ext)) {
      const h1Matches = [...content.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      if (h1Matches.length > 1) {
        multiH1Files.push({ file: rel, count: h1Matches.length });
      }
      for (const hm of h1Matches) {
        const inner = hm[1].replace(/<[^>]+>/g, "").trim();
        if (!inner) emptyH1Files.push(rel);
      }

      const imgTags = [...content.matchAll(/<img\b[^>]*>/gi)];
      totalImg += imgTags.length;
      for (const im of imgTags) {
        if (!/\balt\s*=\s*['"][^'"]+['"]/i.test(im[0]) && !/\balt\s*=\s*\{/i.test(im[0])) {
          missingAltImg++;
        }
      }

      if (/(?:setTimeout|useEffect)[\s\S]{0,160}(?:modal|popup|newsletter|subscribe)/i.test(content)) {
        popupSuspects.push(rel);
      }
    }

    // 3. Colors, border-radius, !important in style & markup files
    for (const m of content.matchAll(/#[0-9a-fA-F]{3,6}\b/g)) {
      const hex = normalizeHex(m[0]);
      if (!hex) continue;
      hexCounts.set(hex, (hexCounts.get(hex) || 0) + 1);
      if (isNeonOrElectric(hex)) neonHexes.add(hex);
    }

    for (const m of content.matchAll(/border-radius\s*:\s*([0-9]+px|9999?px|50%)/gi)) {
      radiiSet.add(m[1].toLowerCase());
    }
    for (const m of content.matchAll(/\brounded-(none|sm|md|lg|xl|2xl|3xl|full)\b/g)) {
      radiiSet.add(`tw:${m[0]}`);
    }

    const impCount = (content.match(/!important/g) || []).length;
    if (impCount > 0) {
      totalImportant += impCount;
      importantFiles.push({ file: rel, count: impCount });
    }
  }

  const { rules: rulesFile, tokens } = themeBundle;
  const rules = rulesFile.rules;
  const themeHexes = new Set(
    Object.values(tokens.color || {})
      .map((v) => (typeof v === "string" ? normalizeHex(v) : null))
      .filter(Boolean),
  );
  const topHexes = [...hexCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([hex, count]) => ({ hex, count, inTheme: themeHexes.has(hex) }));

  const findings = [];

  // Check 1: Webfont budget
  findings.push({
    id: "webfonts",
    label: "Webfont 字族数量",
    status: fontFamilies.size <= rules.maxWebfonts ? "pass" : "fail",
    observed: `${fontFamilies.size} 套（${[...fontFamilies].slice(0, 6).join(", ") || "仅系统字体"}）`,
    target: `≤ ${rules.maxWebfonts} 套（推荐：${tokens.typography.openSourceFallback.display.split(",")[0].replace(/"/g, "")} / ${tokens.typography.openSourceFallback.body.split(",")[0].replace(/"/g, "")}）`,
    level: "L2",
  });

  // Check 2: Single readable H1
  const h1Ok = multiH1Files.length === 0 && emptyH1Files.length === 0;
  findings.push({
    id: "heading-h1",
    label: "单页唯一可读 H1",
    status: h1Ok ? "pass" : "fail",
    observed: h1Ok
      ? "未发现单文件多 H1 或空 H1"
      : `多 H1 文件 ${multiH1Files.length} 个，空 H1 文件 ${emptyH1Files.length} 个`,
    target: "每页仅 1 个含可读文本的 <h1>，且字号大于 <h2>",
    details: { multiH1Files: multiH1Files.slice(0, 5), emptyH1Files: emptyH1Files.slice(0, 5) },
    level: "L2",
  });

  // Check 3: Radius consistency
  const radiusCount = radiiSet.size;
  findings.push({
    id: "radius-consistency",
    label: "圆角几何一致性",
    status: radiusCount <= 3 ? "pass" : "warn",
    observed: `${radiusCount} 种圆角值（${[...radiiSet].slice(0, 8).join(", ") || "无显式声明"}）`,
    target: `按钮/输入统一 ${tokens.radius.button}，卡片 ${tokens.radius.card}，色卡 ${tokens.radius.swatch}`,
    level: "L1",
  });

  // Check 4: Color drift & neon pollution
  const hasPureBlackViolation =
    themeBundle.entry.id === "epig" && hexCounts.has("#000000");
  findings.push({
    id: "color-hygiene",
    label: "色板洁净度与硬编码离散度",
    status:
      neonHexes.size > 0 || hasPureBlackViolation
        ? "fail"
        : hexCounts.size > 20
          ? "warn"
          : "pass",
    observed: `共 ${hexCounts.size} 个硬编码色值${neonHexes.size ? `，含高饱和电光色 ${[...neonHexes].join(", ")}` : ""}${hasPureBlackViolation ? "，含 #000000 纯黑" : ""}`,
    target: `收敛至主题色板（主底 ${tokens.color.canvas} / 衬底 ${tokens.color.subtle} / 强调 ${tokens.color.accent}）`,
    level: "L1",
  });

  // Check 5: CSS !important cascade risk
  findings.push({
    id: "cascade-risk",
    label: "CSS 级联覆盖风险（!important）",
    status: totalImportant === 0 ? "pass" : totalImportant > 10 ? "warn" : "pass",
    observed: `${totalImportant} 处 !important（涉及 ${importantFiles.length} 个文件）`,
    target: "改造前评估高权重覆盖风险，避免直接用 !important 硬压第三方插件",
    details: importantFiles.sort((a, b) => b.count - a.count).slice(0, 5),
    level: "L1",
  });

  // Check 6: Image alt coverage
  const altMissRatio = totalImg === 0 ? 0 : Math.round((missingAltImg / totalImg) * 100);
  findings.push({
    id: "img-alt",
    label: "图片 alt 无障碍与 SEO 覆盖",
    status: totalImg === 0 || altMissRatio <= 10 ? "pass" : "warn",
    observed: totalImg === 0 ? "未扫描到静态 <img>" : `缺失 ${missingAltImg} / ${totalImg}（${altMissRatio}%）`,
    target: "核心商品图与首屏图 alt 覆盖 ≥ 95%",
    level: "L2",
  });

  // Check 7: 0s popup risk
  findings.push({
    id: "zero-second-popup",
    label: "开屏自动弹窗风险",
    status: popupSuspects.length === 0 ? "pass" : "warn",
    observed:
      popupSuspects.length === 0
        ? "未发现明显的定时自动开屏弹窗代码"
        : `发现 ${popupSuspects.length} 处疑似定时弹窗触发（${popupSuspects.slice(0, 3).join(", ")}）`,
    target: "取消 0 秒全屏留资弹窗，改为滚动后或页脚触发",
    level: "L2",
  });

  const summary = {
    pass: findings.filter((f) => f.status === "pass").length,
    warn: findings.filter((f) => f.status === "warn").length,
    fail: findings.filter((f) => f.status === "fail").length,
  };

  return {
    auditedAt: new Date().toISOString(),
    projectDir,
    hasGit,
    detectedStacks: stacks,
    scannedFiles: allFiles.length,
    theme: {
      id: themeBundle.entry.id,
      styleSlug: themeBundle.entry.styleSlug,
      brand: themeBundle.entry.brand,
      displayName: themeBundle.entry.displayName,
      priceTier: themeBundle.entry.priceTier,
      decisionPace: themeBundle.entry.decisionPace,
    },
    businessFit: rulesFile.businessFit,
    summary,
    findings,
    topHexes,
    recommendedIntegration: getIntegrationAdvice(stacks, themeBundle.entry.id),
  };
}

function getIntegrationAdvice(stacks, themeId) {
  if (stacks.includes("shopify-liquid")) {
    return `检测到 Shopify Liquid 主题：建议将 themes/${themeId}/tokens.css 复制为 assets/dtc-theme-${themeId}.css，在 layout/theme.liquid 引入，并映射到现有主题变量（如 --color-background、--buttons-radius），不碰 checkout 与第三方 App 容器。`;
  }
  if (stacks.includes("tailwind-v4") || stacks.includes("tailwind")) {
    return `检测到 Tailwind CSS 项目：建议引入 themes/${themeId}/tokens.css 并在全局 CSS 中将 --dtc-* 映射到 @theme 或语义变量，先以 L1 Token 层无痛验证，再按需推进 L2/L3。`;
  }
  if (stacks.includes("nextjs") || stacks.includes("react")) {
    return `检测到 React / Next.js 项目：建议在全局入口（如 app/globals.css）引入 themes/${themeId}/tokens.css，先通过局部 data-dtc-theme="${themeId}" 验证单页效果，确认无副作用后再放开全站。`;
  }
  return `检测到通用 Web 项目：直接引入 themes/${themeId}/tokens.css，通过 CSS Variables 平滑替换现有背景色、文字色、圆角与按钮高度。`;
}

function formatMarkdown(report) {
  const icon = { pass: "PASS", warn: "WARN", fail: "FAIL" };
  const lines = [
    `# DTC 设计系统审计报告 · 目标主题：${report.theme.displayName}`,
    "",
    `- **项目目录**：\`${report.projectDir}\``,
    `- **自动识别技术栈**：${report.detectedStacks.map((s) => `\`${s}\``).join(" · ")}（Git 仓库：${report.hasGit ? "是，可自动建分支隔离" : "否，改前请先备份"}）`,
    `- **扫描文件数**：${report.scannedFiles} · **审计结论**：通过 ${report.summary.pass} 项 / 警告 ${report.summary.warn} 项 / 待修 ${report.summary.fail} 项`,
    "",
    `## 1. 商业定位适配检查`,
    `- **该风格最适配**：${report.businessFit.idealFor.join(" / ")}`,
  ];

  if (report.businessFit.cautionFor?.length) {
    for (const c of report.businessFit.cautionFor) {
      lines.push(`- **适配预警（${c.profile}）**：${c.warning}`);
    }
  } else {
    lines.push(`- **适配预警**：该基准主题兼顾质感与转化，适用于绝大多数中高端独立站。`);
  }

  lines.push(
    "",
    `## 2. 源码审计差距表`,
    "",
    `| 状态 | 检查项 | 当前项目实测 | 目标主题规范 | 建议档位 |`,
    `| --- | --- | --- | --- | --- |`,
  );
  for (const f of report.findings) {
    lines.push(`| **${icon[f.status]}** | ${f.label} | ${f.observed} | ${f.target} | ${f.level} |`);
  }

  lines.push(
    "",
    `## 3. 推荐接入方式（框架自适应）`,
    report.recommendedIntegration,
    "",
    `## 4. 请确认改造档位（未确认前不修改任何业务代码）`,
    `- **L1 · 无痛 Token 层**：仅映射色彩、圆角、字阶与控件尺寸变量，零结构风险。`,
    `- **L2 · 语义与体验修复层**：合并多余 Webfont、修正多 H1 / 空 H1、补齐 img alt 与对比度。`,
    `- **L3 · 单页局部重构层**：指定 1 个核心页（如首页 Hero 或商品页 BuyBox）按主题规范重构。`,
  );
  return lines.join("\n");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const themesRoot = findThemesRoot(opts.themesDir, opts.dir);
  const resolved = resolveTheme(themesRoot, opts.theme);

  if (!resolved.entry) {
    console.log("可用品牌风格主题（--theme 可填 ID、风格名或品牌名）：\n");
    for (const t of resolved.index.themes) {
      console.log(`  - ${t.id.padEnd(14)} | ${t.styleSlug.padEnd(16)} | ${t.displayName}`);
      console.log(`    ${t.summary}`);
    }
    process.exit(0);
  }

  const report = auditProject(opts.dir, resolved);
  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(formatMarkdown(report));
  }
}

main();

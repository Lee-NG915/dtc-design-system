---
name: dtc-theme-audit
description: >
  通用的海外独立站设计系统审计与按品牌风格改造 Skill（来自 dtc-design-system）。
  当用户希望以某个品牌风格（如 Maiden Home / 画廊极简风、Albany Park / 暖调现代风、E-pig / 米白深苔风）
  审计当前网站项目、输出改造建议，并在确认后可控落地改造时加载本 Skill。
  支持任意前端与建站技术栈（Shopify Liquid、Next.js、Tailwind CSS、React、Vue/Nuxt、Astro、原生 HTML/CSS）。
---

# DTC Theme Audit & Redesign（通用品牌风格审计与可控改造 Skill）

本 Skill 依托 `dtc-design-system` 内置的框架无关风格主题包（`themes/`），帮助任何网站项目完成 **「只读审计 → 商业适配预警 → 确认改造档位 → 分级安全落地 → 回归验收」** 的 5 步工程闭环。

## 强制安全原则（不可违背）

1. **先只读审计，未经用户明确确认绝不改代码**：必须先运行本地审计脚本、呈现《现状 vs 目标风格差距报告》与 L1 / L2 / L3 改造方案，等待用户回复确认档位后再动手。
2. **商业定位适配优先**：如果用户的客单价、品类或转化模式与所选品牌风格冲突（例如低客单强促销站套用极简慢决策风），必须在报告中明确提示风险，并给出折中建议（如保留高对比主 CTA，只吸收字体与留白纪律）。
3. **只用提纯洁净规范，不抄原站 Bug**：所有主题均已剔除原站实测缺陷（如 5 套混装字体、多 `<h1>` 倒挂、插件电光蓝污染、0 秒全屏弹窗），并自带开源可商用替代字体栈。
4. **严格保护业务红线**：改造前强制建议/创建独立 Git 分支（如 `style/dtc-<theme>`），**严禁触碰支付逻辑、结账表单提交、GA4/Pixel 埋点代码与第三方鉴权逻辑**；优先使用 CSS Variables 作用域映射，避免粗暴写 `!important`。

---

## 5 步标准执行流程

### 第 1 步：确认目标品牌风格并读取主题规范
1. 读取主题注册表 `themes/index.json`（优先从包路径 `node_modules/dtc-design-system/themes/` 或仓库根目录 `themes/` 定位）。
2. 根据用户提到的品牌名或风格名匹配目标主题（支持别名模糊匹配）：
   - `maiden-home` / `gallery-minimal`：画廊极简风（Maiden Home）
   - `albany-park` / `warm-modular`：暖调现代风（Albany Park · 治理洁净版）
   - `epig` / `epig-editorial`：米白深苔编辑风（E-pig 原创基准）
3. 加载该主题目录下的 `tokens.json`、`audit-rules.json` 与 `guidelines.md`。若用户尚未指定品牌，先列出全部可用主题的定位与价格带让用户挑选。

### 第 2 步：自动探测项目技术栈并运行只读审计
运行 0 依赖审计脚本（不修改任何项目文件）：

```bash
node <skill-dir>/scripts/audit-project.mjs --theme <theme-id> --dir <target-project-dir>
```

脚本会自动完成：
- **技术栈识别**：自动检测 `Shopify Liquid`、`Next.js`、`Tailwind CSS (v3/v4)`、`Vue / Nuxt`、`Astro`、`React / Vite` 或原生 `HTML / CSS`。
- **源码级扫描**：统计 Webfont 数量、单文件多 `<h1>` 或空 `<h1>`、硬编码色值离散度与霓虹色污染、按钮圆角分裂、`!important` 级联风险、图片缺失 `alt` 覆盖率与开屏弹窗隐患。
- **可选实机增强**：若用户提供了本地预览 URL（如 `http://localhost:3000`），可结合 Chrome DevTools / Lighthouse 补充实测 LCP、TBT 与总传输体积。

### 第 3 步：交付《审计报告 + 3 档改造方案》并等待用户确认
向用户交付一份结构清晰、带具体文件路径和数字的中文报告：
1. **项目现状与技术栈识别结果**
2. **商业定位适配提醒**（结合目标主题的 `businessFit.cautionFor`）
3. **差距清单**（字体、色板、圆角、H1/H2 语义层级、无障碍与 `!important` 级联风险）
4. **请用户勾选改造深度（默认推荐从 L1 或 L1+L2 起步）**：
   - **L1 · 无痛 Token 换肤层（风险最低）**：仅引入主题 `tokens.css` 并映射现有色彩、字族、圆角与间距变量，不动 DOM 结构与交互逻辑。
   - **L2 · 语义与体验修复层（强烈推荐）**：在 L1 基础上，合并多余 Webfont、修正多 `<h1>` 与 `h2 > h1` 倒挂、补齐缺失 `alt`、修正白字叠浅图对比度与 0 秒弹窗时机。
   - **L3 · 单页局部重构层（精准提质）**：仅针对用户指定的 1 个核心页（例如首页 Hero 或商品页 BuyBox），按目标品牌的留白节奏与组件规范进行结构重构。

**在此暂停，等待用户回复确认（例如「执行 L1+L2」或「按建议改 L1」）。**

### 第 4 步：按项目技术栈自适应安全落地
收到用户确认后，按以下护栏执行最小化改造：
1. **创建独立分支**：若目标目录是 Git 仓库且当前在 `main` / `master`，先提示或切到 `style/dtc-<theme-id>` 分支。
2. **按自动识别出的技术栈采用对应无痛接入方式**：
   - **Tailwind CSS v4 / Next.js**：将 `themes/<id>/tokens.css` 引入全局样式（如 `app/globals.css`），把 `--dtc-*` 映射到 `@theme` 变量或现有 semantic tokens，保留原有工具类不破坏布局。
   - **Shopify Liquid 主题**：在 `assets/` 写入 `dtc-theme-<id>.css`，在 `layout/theme.liquid` 中通过 `stylesheet_tag` 加载，并将 `:root` 变量平滑映射到主题原有变量（如 Dawn 的 `--color-background`、`--buttons-radius`），绝不覆写 `checkout` 与第三方 App 容器。
   - **React / Vue / Astro / 原生 HTML+CSS**：拷贝 `themes/<id>/tokens.css` 到项目样式目录并在入口引入，优先给目标区域挂 `data-dtc-theme="<id>"` 局部验证，再平滑覆盖全局。
3. **保留业务与第三方隔离**：不修改任何支付、结账、购物车接口、数据分析埋点代码；如发现老代码存在高频 `!important`，在变更说明中明确标注未强行覆盖的位置。

### 第 5 步：改后自动复测与前后对比交付
1. 重新运行审计脚本 `audit-project.mjs --theme <theme-id> --dir <target-project-dir>`，输出改前 vs 改后指标对比。
2. 运行项目自身的校验命令（如 `pnpm typecheck` / `npm run build` / `shopify theme check`）确认零编译报错。
3. 汇总改动文件清单、回滚方式（`git checkout`）与下一步视觉验收建议（桌面与 390px 手机视口检查）。

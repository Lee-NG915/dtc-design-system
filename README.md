# DTC 设计系统博物馆 & 通用主题 Skill（`dtc-design-system`）

> 由 **Color** 开源维护。一方面是按 `Homepage → PLP → PDP → Cart → Checkout → Account` 6 大漏斗页实测沉淀的 **Storybook 在线设计系统博物馆**，另一方面也是**跨框架通用的品牌风格主题包 + AI 审计改造 Skill**（支持 Shopify Liquid、Next.js、Tailwind CSS、React、Vue/Nuxt、Astro 与原生 HTML/CSS）。

- **在线 Storybook 演示（Chromatic）**：https://6aaa5dc4ac6ac788331d9f01-cfqtqhspet.chromatic.com/
- **关联调研与内容仓库**：`../self-database/`

---

## 1. 已收录的品牌风格主题（`themes/`）

每个主题同时绑定对应品牌名与中文风格名，并**剔除了原站实测缺陷**（如 5 套混装字体、多 H1 倒挂、插件电光蓝污染与 0 秒弹窗），内置免费可商用开源替代字体栈：

| 主题 ID | 风格别名 | 绑定品牌与定位 | 适用场景 |
| --- | --- | --- | --- |
| `maiden-home` | `gallery-minimal` / `画廊极简风` | **Maiden Home**（\$2,800–\$8,850+） | 0px 锐角、暖象牙灰阶、单一字族与大留白；适合高客单慢决策与强材质叙事 |
| `albany-park` | `warm-modular` / `暖调现代风` | **Albany Park · 治理洁净版**（\$1,500–\$5,400+） | 暖燕麦/暖沙色板、4px 轻圆角与 2px 色卡方片；适合温暖亲和与清晰促销转化 |
| `epig` | `epig-editorial` / `米白深苔风` | **E-pig 原创基准**（移动端 89 分 / 451KB） | 米白 `#FAF7EF` 配深苔绿 `#495133 / #28301C`，物理分栏不压图，兼顾质感与转化 |
| `cowboy` | `connected-minimal` / `联网极简风` | **Cowboy**（Cruiser €3,299 样本） | 单一 SuisseIntl、黑白灰与 8px/胶囊几何；适合精选 SKU、试骑与交付信息跨页接力 |
| `tenways` | `urban-value` / `城市参数风` | **TENWAYS US**（CGO600 Pro $1,599 促销样本） | Plus Jakarta Sans、蓝黑层级与 24px CTA；适合参数对比、服务伙伴与主商品优先的赠品分组 |
| `away` | `editorial-travel` / `编辑旅行风` | **Away**（The Carry-On $275 快照） | Lyon 衬线主张、Graphik 控件与 80px 胶囊；适合编辑叙事与清晰购物操作 |
| `monos` | `considered-travel` / `克制旅行风` | **Monos**（Carry-On $234 促销快照） | Cabin + Vollkorn、浅沙灰阶与直角控件；适合型号比较、规格与库存状态表达 |
| `tonal` | `strength-service` / `力量服务化风` | **Tonal**（Tonal 2 $3,095 + Essentials $495 快照） | GT Extended / GT America 字族分工；适合配件、会员、安装和空间验收的服务化硬件 |
| `speediance` | `modular-strength` / `模块力量风` | **Speediance US**（GM3 Core $3,489 快照） | Helvetica Now Var、蓝橙行动色与高圆角；适合套餐、Care、赠品和大件配送边界 |
| `byredo` | `monochrome-fragrance` / `黑白极简香氛` | **Byredo**（Mojave Ghost EDP 50ml US$235 快照） | byredoSans、黑白直角与 44px CTA；适合容量、先试装与退货条件的同页表达 |
| `diptyque` | `editorial-fragrance` / `编辑式香氛` | **Diptyque**（Eau Rose EDP 75ml US$260 快照） | Apercu Pro / Saint Germain 双字族与 48px CTA；适合香调、SKU、试用与政策透明 |
| `brooklinen` | `crisp-bedding` / `清爽床品风` | **Brooklinen**（Queen Core $199 → $149.25 快照） | Toledo / Brandon 与 20px/56px 控件；适合套装、尺寸和退货费用核对 |
| `parachute` | `quiet-home-editorial` / `安静居家编辑风` | **Parachute**（Queen Percale $269 快照） | Canela / Suisse Intl 与 4px 控件；适合材质叙事、变体库存与低干扰选购 |
| `fellow` | `precision-coffee-ritual` / `精密咖啡仪式` | **Fellow**（Opus 2 $199.95 缺货样本） | Fellow Solar / Sohne 与胶囊控件；适合冲煮方式、规格与缺货通知 |
| `baratza` | `serviceable-coffee-tools` / `可维修咖啡工具` | **Baratza**（Encore ESP White $159.96 促销快照） | Graphik Compact 与 48px 胶囊；适合研磨调节、维修支持与变体库存 |
| `wild-one` | `playful-pet-utility` / `彩色宠物出行风` | **Wild One**（Oxford / Standard $48 → $38.40 快照） | Modern Era / Roboto Serif 与 30px 胶囊；适合尺码、变体、Final Sale 与护理 |
| `fable-pets` | `considered-pet-function` / `温和功能宠物风` | **Fable Pets**（Signature Leash Blush / M $49 快照） | Gelica / Moderat 与 Raindrop 浅蓝；适合宠物属性筛选、尺寸问答与功能说明 |
| `warby-parker` | `blueprint-optical` / `蓝图光学风` | **Warby Parker**（Percey 官方索引 $95 起） | Blueprint / Ink / Warby Blue 与 100px 胶囊；静态证据治理，不冒充当前 PDP 实测 |
| `ace-and-tate` | `kinetic-optical-retail` / `电光配镜零售风` | **Ace & Tate**（Jude Medium €145 起含处方） | AmperSans 与电光蓝胶囊；适合尺寸、镜片分档和配置器购买路径 |
| `owala` | `playful-hydration-pills` / `彩色饮水胶囊风` | **Owala**（PLP $24–$39.99 样本；指定 PDP 区域不可用） | Gilroy 与彩色胶囊；只作区域受限的列表、触控和访问边界研究 |
| `swell` | `sharp-glass-essentials` / `Sharp 玻璃极简风` | **S'well**（Original 18oz 价格未采集；PDP 429） | Sharp 字体变量与 40px 胶囊；仅首页静态证据，不冒充当前 PDP 实测 |
| `material-kitchen` | `material-editorial-utility` / `材料编辑感厨房工具` | **Material Kitchen**（The 8" Knife Cool Neutral $105 快照） | Rom / Teodor 与 0px 控件；单刀、套装、库存和政策边界分层 |
| `misen` | `direct-specification-commerce` / `直接规格驱动电商` | **Misen**（8" ACUTO440 Blue ¥15,225 JPY 促销快照） | polymath 与 2px 控件；固定变体和市场，保留性能波动与质保限制 |
| `grown-alchemist` | `botanical-editorial-skincare` / `植物科技编辑护肤` | **Grown Alchemist**（200mL \$38 / 订阅 \$32.30） | EuropaGro / ArialNarrow、4px 控件与多 H1 治理；B 级容量差异 |
| `dermalogica` | `professional-skin-education` / `专业护肤教育零售` | **Dermalogica**（250mL \$49 / 订阅同价 + 礼物） | helvetica-lt-pro、2px 按钮与灰蓝层级；礼物权益不冒充现金折扣 |
| `olaplex` | `precision-repair-haircare` / `专业修护科技护发` | **OLAPLEX**（100mL \$34 / 订阅 \$30.60） | ABC Diatype 与规格 pill；3 分钟洗前、容量与性能波动分层 |
| `k18` | `molecular-hair-science` / `分子科技修护护发` | **K18**（50mL \$75 / 订阅显示 \$67.50） | Helvetica Neue 与直角控件；4 分钟免洗、品牌自述与加载警告 |
| `leuchtturm1917` | `archival-writing-tools` / `手写归档工具` | **LEUCHTTURM1917**（Medium A5 EUR 24.50） | Helvetica、5px 控件与规格透明；30 天退货与 14 天撤回分开 |
| `moleskine` | `editorial-creative-notebook` / `编辑创意笔记本` | **Moleskine**（Large Dotted Sapphire \$26） | Brandon Grotesque、暖白与橙色会员；变体矩阵与首次 CLS 异常 |

---

## 2. 在你的网站项目中使用 Skill 审计与改造（通用全框架）

### 第 1 步：安装本包并写入 Skill

```bash
# 方式 A：直接从 GitHub 安装到你的项目（任意前端/Shopify 项目通用）
pnpm add -D github:Lee-NG915/dtc-design-system

# 查看所有可用品牌风格主题
npx dtc-ds list

# 一键安装通用审计改造 Skill 到当前项目（自动写入 .agents/skills/ 并软链 .claude/skills/）
npx dtc-ds install-skill
```

### 第 2 步：在你的 AI Agent（Antigravity / Claude Code / Codex / Cursor）中触发

直接用自然语言调用即可（品牌名或风格名都支持）：

> **「用 `dtc-theme-audit` 按 Maiden Home（或画廊极简风 / Albany Park / E-pig）审计我当前网站并给出改造建议」**

Skill 会严格执行 **5 步安全闭环**：
1. **自动识别技术栈**：自动探测 Shopify Liquid / Next.js / Tailwind / Vue / Astro / 原生 CSS。
2. **只读源码审计 + 商业适配预警**：扫描 Webfont 数量、多 `<h1>` / 空 `<h1>`、硬编码色值与电光色污染、圆角分裂、`!important` 级联风险、图片 `alt` 覆盖与 0 秒弹窗隐患。
3. **等待你确认改造档位**：
   - **L1 · 无痛 Token 换肤层**：仅引入纯 CSS 变量映射色彩、字体、圆角与间距，零 DOM 风险；
   - **L2 · 语义与体验修复层**：清理重复字体、修多 `<h1>`、补 `alt`、修对比度与弹窗时机；
   - **L3 · 单页局部重构层**：仅针对你指定的 1 个核心页（如首页 Hero 或 PDP BuyBox）重构。
4. **独立 Git 分支可控落地**：绝不触碰支付、结账、埋点与第三方核心逻辑。
5. **改后自动复测**：重跑审计脚本 + 项目构建校验，给出改前/改后对比。

### 也可以不走 AI，直接命令行使用

```bash
# 只读审计当前项目（支持输出 Markdown 或 --json）
npx dtc-ds audit --theme maiden-home --dir .

# 只把单套纯 CSS + JSON 主题规范复制到你的项目目录
npx dtc-ds copy-theme maiden-home --out ./src/styles/dtc-theme
```

---

## 3. 仓库架构（Storybook 博物馆与通用包双线零干扰）

```text
dtc-design-system/
├── bin/dtc-ds.mjs                # 0 依赖 CLI（list / audit / install-skill / copy-theme）
├── themes/                       # 框架无关的通用风格主题包（单一规范源）
│   ├── index.json                # 主题与品牌绑定注册表
│   ├── maiden-home/              # tokens.css · tokens.json · audit-rules.json · guidelines.md
│   ├── albany-park/              # tokens.css · tokens.json · audit-rules.json · guidelines.md
│   ├── epig/                     # tokens.css · tokens.json · audit-rules.json · guidelines.md
│   ├── cowboy/                   # 城市联网极简主题 + 交付接力规范
│   ├── tenways/                  # 城市参数主题 + 主商品优先赠品分组规范
│   ├── away/                     # 编辑旅行主题 + 买前规格与售后边界
│   ├── monos/                    # 克制旅行主题 + 型号比较与库存状态
│   ├── tonal/                    # 力量服务化主题 + 配件会员安装成本接力
│   ├── speediance/               # 模块力量主题 + 套餐 Care 与大件配送边界
│   ├── byredo/                   # 黑白极简香氛 + 先试装与退货边界
│   ├── diptyque/                 # 编辑式香氛 + 香调/SKU/政策透明
│   ├── brooklinen/               # 清爽床品 + 套装尺寸与退货费用
│   ├── parachute/                # 安静居家编辑 + 变体库存与材质叙事
│   ├── fellow/                   # 精密咖啡仪式 + 缺货通知与冲煮选择
│   ├── baratza/                  # 可维修咖啡工具 + 研磨调节与变体库存
│   ├── wild-one/                 # 彩色宠物出行 + 尺码/变体/Final Sale
│   ├── fable-pets/               # 温和功能宠物 + 属性筛选与尺寸问答
│   ├── warby-parker/             # 蓝图光学 + 静态证据与访问限制
│   ├── ace-and-tate/             # 电光配镜 + 尺寸/镜片/配置器路径
│   ├── owala/                    # 彩色饮水 + 区域受限列表与触控治理
│   ├── swell/                    # Sharp 玻璃极简 + 首页静态证据边界
│   ├── material-kitchen/         # 材料编辑感 + 单刀规格与政策边界
│   ├── misen/                    # 规格驱动 + 指定变体/JPY/性能限制
│   ├── grown-alchemist/          # 植物科技编辑 + 容量与订阅边界
│   ├── dermalogica/              # 专业护肤教育 + 同价订阅权益
│   ├── olaplex/                  # 专业修护科技 + 洗前步骤与容量
│   ├── k18/                      # 分子修护 + 免洗步骤与加载警告
│   ├── leuchtturm1917/           # 手写归档 + 规格与退换分层
│   └── moleskine/                # 编辑创意 + 变体矩阵与 CLS 异常
├── skills/dtc-theme-audit/       # 随包分发的通用 Agent Skill + 0 依赖 audit-project.mjs
├── src/                          # Storybook 博物馆源码（overview / shared / components / brands）
└── .storybook/                   # Storybook 与 Chromatic 配置（完全不受 themes/ 与 skills/ 影响）
```

## 4. 本地开发 Storybook 与 Chromatic 发布

```bash
pnpm install
pnpm storybook         # 启动本地交互式 Storybook (http://localhost:6006)
pnpm typecheck         # TypeScript 严格校验
pnpm build-storybook   # 生产构建校验
pnpm verify            # 类型 + 正式构建的统一发布前检查

# 仅在审核通过后发布；未配置 Token 时保持 local_only，不标记已上线
CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic

# 仅在明确需要更新全部视觉基线时才使用 force；不是默认发布命令
# CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic:force
```

### 发布状态口径

- `source_ready`：品牌源码与主题通过局部检查。
- `integrated`：共享导航、主题索引、包导出和既有品牌回归通过。
- `built`：`pnpm verify` 通过，正式构建可生成。
- `published`：Chromatic 返回可访问的公开 URL，并完成线上烟雾测试。

Git commit / push 不代表 Chromatic 已发布。内容初稿、图像未审核或行为未复核时，不得直接进入 `published`。

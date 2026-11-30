# DTC 设计系统博物馆（dtc-design-system）

> 由 **Color（李东海）** 维护。按 `Homepage → PLP → PDP → Cart → Checkout → Account` 6 大核心电商漏斗页面，从真实海外高客单 DTC 独立站抽离出的可视化、可交互设计系统画廊，并通过 **Chromatic** 持续发布。

- **在线 Storybook 演示（Chromatic）**：https://6aaa5dc4ac6ac788331d9f01-xmjdptqoqe.chromatic.com/
- **关联内容与调研仓库**：`../self-database/`（4 层实测证据链、原始 CDP Token JSON 与官方 Lighthouse HTML 报告）

## 已收录品牌

| 品牌 | 平台与价格带 | 实测漏斗覆盖 | 核心设计语言 |
| --- | --- | --- | --- |
| **Maiden Home** | Shopify Plus · \$2,800–\$8,850+ | 5 / 6 页已实测（Checkout 保留平台边界） | `Maison Neue` 单一字族、暖象牙画廊底色、全站 `0px` 锐角（仅面料胶囊 `40px`） |
| **Albany Park** | Shopify Plus · \$1,500–\$5,400+ | 5 / 6 页已实测（Checkout 保留平台边界） | `Neue Montreal + Open Sans`、暖燕麦/暖沙色板、`2px` 色卡方片、`4px` / `35px` 按钮圆角分裂 |

## 目录结构

```text
src/
├── overview/
│   ├── Introduction.mdx            # 首页总览入口（总览/设计系统博物馆）
│   └── ShowcaseHome.tsx            # 品牌画廊展示主页
├── styles/
│   └── base.css                    # 3 层 CSS Variable 驱动的基础组件样式
├── shared/
│   ├── DesignSystemBoard.tsx       # 单画板基础规范标本（色板 / Aa 字阶 / 圆角 / 间距节奏）
│   ├── BrandDossierView.tsx        # 品牌档案卡片与 6 页采集覆盖率矩阵
│   └── TokenShowcase.tsx           # 表格与对比度辅助视图
├── components/
│   ├── primitives/                 # 6 大 WAI-ARIA 原子组件（Accordion / Button / Input / Badge / SwatchSelector / QuantityStepper）
│   └── patterns/FunnelTemplates.tsx# 6 大电商漏斗页面可交互模板
└── brands/                         # 严格按品牌分目录归档
    ├── maiden-home/                # brand.css · data.ts · Dossier.mdx · Foundations.stories.tsx · stories/
    └── albany-park/                # brand.css · data.ts · Dossier.mdx · Foundations.stories.tsx · stories/
```

## 本地运行与 Chromatic 发布

```bash
pnpm install
pnpm storybook         # 启动本地交互式 Storybook (http://localhost:6006)
pnpm typecheck         # TypeScript 严格校验
pnpm build-storybook   # 生产构建校验

# 推送并自动接受快照基线（appId: 6aaa5dc4ac6ac788331d9f01）
CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic:force
```

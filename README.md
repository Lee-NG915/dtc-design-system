# DTC Design System Museum (v2)

> 对标 **Chakra UI / Kiwi Orbit** 生产级 Storybook 规范，按 `Homepage → PLP → PDP → Cart → Checkout → Account` 6 大电商漏斗页面抽取海外 DTC 独立站的真实设计系统，沉淀为 **3 层 CSS Variable 主题 + 可交互 WAI-ARIA 原子组件 + 全漏斗组合模式**，并通过 **Chromatic** 持续发布。

## 架构设计

```text
src/
├── overview/
│   └── Introduction.mdx            # 首页总览与 6 页抽取口径
├── styles/
│   └── base.css                    # 纯 CSS Variable 驱动的组件交互样式（hover/focus/disabled/aria）
├── shared/
│   └── TokenShowcase.tsx           # Foundations 展示组件（内置实时 WCAG 2.1 对比度计算）
├── brands/                         # 一品牌一目录：3 层 Token CSS + 6 页采集覆盖率档案 + Foundations
│   ├── maiden-home/                # brand.css · Dossier.mdx · Foundations.stories.tsx
│   └── albany-park/                # brand.css · Dossier.mdx · Foundations.stories.tsx
├── components/primitives/          # 对标 Chakra / Orbit 的可交互基础原子组件（支持顶栏一键切品牌皮肤）
│   ├── Accordion (.tsx / .stories.tsx)
│   ├── Button (.tsx / .stories.tsx)
│   ├── Input (.tsx / .stories.tsx)
│   ├── Badge (.tsx / .stories.tsx)
│   ├── SwatchSelector (.tsx / .stories.tsx)
│   └── QuantityStepper (.tsx / .stories.tsx)
└── patterns/                       # 严格映射 6 大电商核心页面的交互式组合模式
    ├── GlobalHeader.stories.tsx    # Homepage
    ├── CollectionPLP.stories.tsx   # PLP
    ├── ProductPDP.stories.tsx      # PDP
    ├── CartDrawer.stories.tsx      # Cart
    ├── CheckoutFlow.stories.tsx    # Checkout
    └── AccountPortal.stories.tsx   # Account
```

## 本地运行与 Chromatic 发布

```bash
pnpm install
pnpm storybook         # 启动本地交互式 Storybook (http://localhost:6006)
pnpm typecheck         # TypeScript 严格校验
pnpm build-storybook   # 生产构建校验

# 首次覆盖替换 Chromatic 旧项目残留构建（appId: 6aaa5dc4ac6ac788331d9f01）
CHROMATIC_PROJECT_TOKEN=你的token pnpm chromatic:force
```

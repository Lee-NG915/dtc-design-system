import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const baratzaColors = [
  { id: "white", name: "White", material: "InStock · current sample", hex: "#F8F4F0" },
  { id: "black", name: "Black", material: "SoldOut · current sample", hex: "#0A0A0A", outOfStock: true },
];

export const baratzaData: BrandFunnelData = {
  brandName: "Baratza",
  announcement: "FREE US SHIPPING $75+ · EXCLUDES REPAIRS · 2026-12-04",
  navItems: ["Shop", "Learn", "Support", "Offers"],
  defaultTransparentHeader: false,
  menuGroups: [
    { title: "按冲煮方式选", items: ["Encore ESP · Espresso + filter", "Encore · Filter", "Shop by Brew Method"] },
    { title: "调节与维护", items: ["#1–20 Espresso", "#21–40 Filter / French press / cold brew", "Quick-Release Burr"] },
    { title: "购买与支持", items: ["30-day eligible returns", "1-year limited warranty", "Parts + repairs"] },
  ],
  plp: {
    breadcrumb: "Home / Coffee Grinders",
    searchLabel: "筛选磨豆机",
    searchPlaceholder: "搜索 Encore ESP...",
    filters: [
      { id: "brew", title: "Brewing Method", content: "先选 espresso 或 filter，再比较调节结构；Encore ESP 的 1–20 为意式，21–40 为滤泡、法压与冷萃。" },
      { id: "burr", title: "Burr Type", content: "Encore ESP 使用 40mm M2 锥刀与 Quick Release 结构；规格来自当前美国 PDP。" },
    ],
    collectionTitle: "Coffee Grinders",
    swatchLabel: "COLOR",
  },
  products: [
    { id: "encore-esp", name: "Encore™ ESP", price: "$159.96", unitPrice: 159.96, tag: "20% off · snapshot", leadTime: "White InStock · Black SoldOut", swatches: baratzaColors },
    { id: "encore", name: "Encore™", price: "$119.96", unitPrice: 119.96, tag: "Filter grinder", leadTime: "Not the ESP comparison sample", swatches: baratzaColors },
  ],
  pdpSpecs: {
    title: "Encore™ ESP",
    badgePrimary: "$159.96 · White InStock",
    badgeSecondary: "40mm M2 · 40 settings",
    variants: [{ id: "white", label: "White · current sale $159.96", unitPrice: 159.96 }],
    defaultVariantId: "white",
    defaultSwatchId: "white",
    variantLabel: "当前可售 SKU",
    swatchLabel: "COLOR",
    secondaryCtaLabel: "查看说明书与清洁步骤",
    installmentText: "常规价 $199.95 · 当前前台促销 $159.96；Schema 仍列 199.95，引用时区分口径。",
    craftTitle: "把 40 档拆成两种调节任务",
    swatches: baratzaColors,
    craftCopy: "1–20 档用于高分辨率意式调节，21–40 档用于 filter、French press 与 cold brew。40mm M2 锥刀、300g 豆仓、120g 接粉仓、54mm 杯与 58mm 转接环均为官方信息。",
    deliveryCopy: "30 天退货仅限 Baratza USA 直购、全新状态、原包装与配件，并需先取得退货标签；一年有限保修覆盖材料与工艺缺陷，不含不当使用、清洁不足和正常磨损。",
  },
  cart: {
    itemName: "Encore™ ESP",
    itemVariant: "White · ZCG495WHT1AUC1A",
    unitPrice: 159.96,
    freeThreshold: 75,
    thresholdCopy: "美国站订单满 $75 免邮，维修除外；当前促销价仅为采样快照。",
    supportBtnLabel: "查看退货与维修",
    showProgress: false,
    notice: "PDP 白色样本可加购，但本研究未点击形成订单；这是组件演示，不是真实购物车。",
    includedTitle: "包装与支持",
    includedItems: ["54mm dosing cup + 58mm adapter", "Quick-Release Burr + brush", "30 天条款与一年有限保修"],
  },
  checkout: { postalHelperText: "公开空车结账仅显示空车提示；此处为组件演示，不提交地址、支付或账户资料。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "Sign in or create an account",
    itemTitle: "Encore™ ESP · White",
    orderNote: "真实入口为 /en-us/auth；只观察登录/注册界面，未提交邮箱或创建账户。",
    secondaryActionLabel: "查看保修与维修指引",
  },
};

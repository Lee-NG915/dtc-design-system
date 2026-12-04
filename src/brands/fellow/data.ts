import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const fellowColors = [
  { id: "black", name: "Black", material: "Standard · sold out sample", hex: "#1E1E1F", outOfStock: true },
  { id: "white", name: "White", material: "Standard · sold out sample", hex: "#F5F5F5", outOfStock: true },
  { id: "cherry-walnut", name: "Cherry Red + Walnut", material: "Premium · sold out sample", hex: "#8A110D", outOfStock: true },
  { id: "woodland-walnut", name: "Woodland + Walnut", material: "Premium · sold out sample", hex: "#495133", outOfStock: true },
];

export const fellowData: BrandFunnelData = {
  brandName: "Fellow",
  announcement: "FREE US SHIPPING $75+ · 2026-12-04 US SAMPLE",
  navItems: ["Espresso", "Coffee Makers", "Grinders", "Kettles", "Bundle + Save"],
  defaultTransparentHeader: false,
  menuGroups: [
    { title: "按冲煮方式选", items: ["Opus 2 · Espresso to cold brew", "Ode Gen 2 · Filter only", "Compare Grinders"] },
    { title: "调节与工作流", items: ["48mm conical burrs", "Stepless side dial", "100g / 30g catch cups"] },
    { title: "买前确认", items: ["Current variant availability", "30-day returns", "2+ year warranty"] },
  ],
  plp: {
    breadcrumb: "Home / Coffee Grinders",
    searchLabel: "查找磨豆机",
    searchPlaceholder: "搜索 Opus 2 / Ode...",
    filters: [
      { id: "brew", title: "冲煮方式", content: "Opus 2 覆盖 espresso、pour-over、drip、AeroPress、French press 与 cold brew；Ode Gen 2 不用于 espresso。" },
      { id: "workflow", title: "调节与接粉", content: "Opus 2 使用 48mm 锥刀与无级侧拨盘，配 100g 冲煮接粉杯和 30g 意式接粉杯。" },
    ],
    collectionTitle: "Shop Coffee Grinders",
    swatchLabel: "Color",
  },
  products: [
    { id: "opus-2", name: "Opus 2 Conical Burr Grinder", price: "$199.95", unitPrice: 199.95, tag: "Sold out · sample", leadTime: "48mm conical · Stepless", swatches: fellowColors },
    { id: "opus-2-premium", name: "Opus 2 · Wood + Metal", price: "$249.95", unitPrice: 249.95, tag: "Sold out · sample", leadTime: "Wood lid + metal dial", swatches: fellowColors.slice(2) },
  ],
  pdpSpecs: {
    title: "Opus 2 Conical Burr Grinder",
    badgePrimary: "$199.95 · Sold out",
    badgeSecondary: "48mm · Stepless",
    variants: [
      { id: "standard", label: "Standard · $199.95 snapshot", unitPrice: 199.95 },
      { id: "premium", label: "Wood + Metal · $249.95 snapshot", unitPrice: 249.95 },
    ],
    defaultVariantId: "standard",
    defaultSwatchId: "black",
    variantLabel: "配置（本次均不可加购）",
    swatchLabel: "Color",
    secondaryCtaLabel: "查看研磨与清洁指南",
    installmentText: "Notify Me When Available · 不将缺货样本演示成可下单商品",
    primaryCtaMode: "notify",
    primaryCtaLabel: "Notify Me When Available",
    craftTitle: "一台机器，先选冲煮与接粉方式",
    swatches: fellowColors,
    craftCopy: "官网公开 48mm 不锈钢锥刀、无级侧拨盘、100g 冲煮接粉杯与 30g 意式接粉杯，兼容 54/58mm 手柄。近零残粉是品牌表述，本研究未做实测排名。",
    deliveryCopy: "PDP 显示 30-day Returns、2+ Year Warranty 与 Fast + Free US Shipping。退货条件和延保范围需链接当前完整政策；缺货样本不推断发货日期。",
  },
  cart: {
    itemName: "Opus 2 Conical Burr Grinder",
    itemVariant: "Black · Standard · 缺货样本",
    unitPrice: 199.95,
    freeThreshold: 75,
    thresholdCopy: "美国本土订单满 $75 免邮的公开摘要； exclusions 以当前政策为准。",
    supportBtnLabel: "查看退换与保修",
    showProgress: false,
    notice: "官网样本不可加购；本购物车仅演示组件状态，不是真实订单。",
    includedTitle: "买前核对",
    includedItems: ["48mm 锥刀与无级调节", "54/58mm 手柄兼容", "缺货状态与退货保修条件"],
  },
  checkout: { postalHelperText: "仅演示地区与运费校验；空车结账回首页，未提交任何资料。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "公开邮箱账户入口",
    itemTitle: "Opus 2 · Black · Sold out sample",
    orderNote: "只观察到公开 Account 登录页；未登录、未注册、未提交个人资料。",
    secondaryActionLabel: "查看研磨指南",
  },
};

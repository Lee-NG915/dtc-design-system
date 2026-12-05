import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

/** Computed UI colours, not inferred product colourways. */
export const owalaUiColors = [
  { id: "ui-graphite", name: "UI Graphite", material: "Computed CSS · not a bottle swatch", hex: "#4B4C4E" },
  { id: "ui-customize", name: "UI Customize", material: "Computed CSS · not a bottle swatch", hex: "#855763" },
  { id: "ui-category", name: "UI Category Blue", material: "Computed CSS · not a bottle swatch", hex: "#293A8F" },
  { id: "ui-filter", name: "UI Filter Grey", material: "Computed CSS · not a bottle swatch", hex: "#E7E7E7" },
];

export const owalaData: BrandFunnelData = {
  brandName: "Owala",
  announcement: "Japan 区域会话 · 首访地区与 Cookie 弹窗 · 未切换地区",
  navItems: ["FreeSip", "FreeSip Twist", "40oz Tumbler", "Shop All"],
  menuGroups: [
    { title: "首页分类", items: ["Hydration", "Coffee & Tea", "Bags", "Accessories"] },
    { title: "本次限制", items: ["指定 PDP 区域不可用", "空 checkout 区域不可用", "账户跨 host 后未采集"] },
    { title: "证据口径", items: ["Japan 区域会话", "$ 页面标价", "最终结算币种未核实"] },
  ],
  plp: {
    breadcrumb: "Owala / All / Japan session",
    searchLabel: "本地筛选抽象",
    searchPlaceholder: "筛选本次四个 PLP 样本...",
    filters: [
      { id: "material", title: "Material", content: "样本商品卡显示 Stainless Steel；未展开完整筛选选项。" },
      { id: "size", title: "Product Type / Size", content: "样本含 FreeSip 24oz / 32oz；不是完整容量清单。" },
      { id: "availability", title: "Hide Out of Stock", content: "页面另有 Out of Stock - Notify Me；不等于真实下单验证。" },
    ],
    collectionTitle: "All · 原站 DOM 为 461 Results",
    swatchLabel: "商品色卡未采集 hex",
  },
  products: [
    { id: "toile-24", name: "FreeSip Stainless Steel · Toile Be Home", price: "$34.99", unitPrice: 34.99, tag: "24oz · PLP snapshot", leadTime: "Add to cart 文案；未下单", swatches: [] },
    { id: "out-blue-24", name: "FreeSip Stainless Steel · Out of the Blue", price: "$29.99", unitPrice: 29.99, tag: "24oz · PLP snapshot", leadTime: "Add to cart 文案；未下单", swatches: [] },
    { id: "sugar-high-24", name: "FreeSip Stainless Steel · Sugar High", price: "$24.00 · was $29.99", unitPrice: 24, tag: "24oz · PLP -20%", leadTime: "促销仅为页面快照", swatches: [] },
    { id: "woodland-32", name: "FreeSip Stainless Steel · Woodland Boho", price: "$39.99", unitPrice: 39.99, tag: "32oz · PLP snapshot", leadTime: "Add to cart 文案；未下单", swatches: [] },
  ],
  pdpSpecs: {
    title: "FreeSip Twist · Not available in your region",
    badgePrimary: "PDP 价格未采集",
    badgeSecondary: "区域不可用",
    variants: [{ id: "unavailable", label: "无可用 PDP 变体", unitPrice: 0 }],
    defaultVariantId: "unavailable",
    defaultSwatchId: "ui-graphite",
    variantLabel: "没有可用变体；unitPrice=0 只是类型占位，不是商品价格",
    swatchLabel: "UI tokens · 非商品颜色",
    primaryCtaMode: "notify",
    primaryCtaLabel: "Region unavailable",
    showInstallment: false,
    craftTitle: "机制未采集",
    swatches: owalaUiColors,
    craftCopy: "指定 PDP 双端显示 Not available in your region；不推断 Twist 杯盖、饮用方式、保温或防漏。",
    deliveryCopy: "空车只显示 Taxes and shipping calculated at checkout；保修与退换正文未取得。",
  },
  cart: {
    itemName: "Your cart is empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 0,
    thresholdCopy: "Taxes and shipping calculated at checkout；未验证费用。",
    supportBtnLabel: "购物入口",
    showProgress: false,
    notice: "空车实测；unitPrice=0 不是免费商品或订单金额。",
    includedTitle: "可见购物入口",
    includedItems: ["Shop FreeSip", "Shop Freesip Twist", "Shop 40oz Tumbler", "Shop All"],
  },
  checkout: { postalHelperText: "区域不可用；没有真实结账表单，不使用共享结账组件。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "重定向后未采集",
    itemTitle: "my.owalalife.com/authentication/login",
    orderNote: "目标 host 未在 manifest 白名单；无截图，未提交凭据。",
    secondaryActionLabel: "账户表单未采集",
  },
};

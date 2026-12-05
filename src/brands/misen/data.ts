import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "blue", name: "Blue", material: "AICHI ACUTO440 · official claim", hex: "#2E5283" },
  { id: "black", name: "Black", material: "AICHI ACUTO440 · official claim", hex: "#000000" },
  { id: "red", name: "Red", material: "AICHI ACUTO440 · official claim", hex: "#D82327" },
  { id: "white", name: "White", material: "AICHI ACUTO440 · official claim", hex: "#FFFFFF" },
];

export const misenData: BrandFunnelData = {
  brandName: "Misen",
  announcement: "Our Biggest Sale of the Year! 25% Off · JPY snapshot",
  navItems: ["Holiday", "Shop All", "Cookware", "Knives", "Tableware", "Misenware", "Tools"],
  currencySymbol: "¥",
  menuGroups: [
    { title: "Single Knives", items: ["8\" Chef's Knife · Blue · ¥15,225", "4.25\" Petty Knife · Blue · ¥8,475", "其他颜色需逐变体复核"] },
    { title: "ACUTO440 官网自述", items: ["AICHI ACUTO440 Japanese steel", "58±2 HRC", "Hybrid blade · rounded spine / bolster"] },
    { title: "证据边界", items: ["C 级跨市场", "库存与护理正文未验证", "质保 / 退换 / 配送全文未采集"] },
  ],
  plp: {
    breadcrumb: "Home / Shop All",
    searchLabel: "筛选全品集合",
    searchPlaceholder: "搜索 shop all...",
    filters: [
      { id: "category", title: "Category / Product Type", content: "Shop All 为全品集合；405 items 是当次页面计数，刀具样本不能代表完整列表。" },
      { id: "attributes", title: "Color / Materials / Compatibility", content: "官网还有 Gift Guide；移动端以 FILTER 入口呈现，右侧分类导航只记录可见范围。" },
    ],
    collectionTitle: "Shop All · 405 items snapshot",
    swatchLabel: "Color",
  },
  products: [
    { id: "acuto-8-blue", name: "8\" Chef's Knife (ACUTO440) - Blue", price: "¥15,225", unitPrice: 15225, tag: "Single · 25% Off", leadTime: "Regular ¥20,300 · JPY", swatches: colors },
    { id: "acuto-petty-blue", name: "4.25\" Petty Knife (ACUTO440) - Blue", price: "¥8,475", unitPrice: 8475, tag: "Single · New", leadTime: "Regular ¥11,300 · JPY", swatches: colors },
    { id: "acuto-8-black", name: "8\" Chef's Knife (ACUTO440) - Black", price: "¥15,225", unitPrice: 15225, tag: "Single · 25% Off", leadTime: "Regular ¥20,300 · 变体需另行复核", swatches: colors },
  ],
  pdpSpecs: {
    title: "8\" Chef's Knife (ACUTO440) - Blue",
    badgePrimary: "¥15,225 · 25% Off",
    badgeSecondary: "Blue · 库存未验证",
    variants: [{ id: "blue-8-inch", label: "8\" blade · 13.6\" total", unitPrice: 15225 }],
    defaultVariantId: "blue-8-inch",
    defaultSwatchId: "blue",
    variantLabel: "Dimensions",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对 Use & Care 与质保缺口",
    showInstallment: false,
    craftTitle: "ACUTO440、刃形与品牌实验自述",
    swatches: colors,
    craftCopy: "官网自述 AICHI ACUTO440 Japanese steel、58±2 HRC、hybrid blade、rounded spine / bolster；品牌实验文案为 50 天浸水与最多 100 次洗碗机循环耐锈。未捕获 full-tang 或完整护理说明，不做实物性能结论。",
    deliveryCopy: "PDP 仅见 Lifetime Warranty Against Defects 短句；Returns / Warranty / Care 链接存在，但配送、退换和质保完整条件未采集，空车 checkout 回首页。",
  },
  cart: {
    itemName: "8\" Chef's Knife (ACUTO440) - Blue",
    itemVariant: "Blue · 8\" blade",
    unitPrice: 15225,
    freeThreshold: 0,
    thresholdCopy: "空车只显示 Your cart is empty 与 Continue Shopping；没有配送阈值证据。",
    supportBtnLabel: "配送 / 退换 / 质保全文待验证",
    showProgress: false,
    notice: "C 级 JPY 快照；未添加商品，不与 Material 换汇或比较价差。",
    includedTitle: "空车证据边界",
    includedItems: ["Your cart is empty", "Continue Shopping", "政策链接 ≠ 条款全文", "库存 / 运费 / 支付未验证"],
  },
  checkout: { postalHelperText: "空车直访回首页；没有真实结账表单证据，不连接物流、折扣或支付。" },
  account: {
    orderNumber: "账户页未捕获",
    orderStatus: "account.misen.com · expectedHost mismatch",
    itemTitle: "ACUTO440 Blue · 仅研究语境",
    orderNote: "最终 host 已在 allowHosts，但不同于默认 expectedHost misen.com；双端无截图，登录字段和机制未知。",
    secondaryActionLabel: "不猜测登录机制",
  },
};

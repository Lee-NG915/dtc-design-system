import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "midnight-black", name: "Midnight Black", material: "Classic", hex: "#303030" },
  { id: "desert-taupe", name: "Desert Taupe", material: "Classic · observed sample color", hex: "#C7B9AD" },
  { id: "sage-green", name: "Sage Green", material: "Classic", hex: "#9FA893" },
  { id: "ocean-blue", name: "Ocean Blue", material: "Classic", hex: "#718B9A" },
];

export const monosData: BrandFunnelData = {
  brandName: "Monos",
  announcement: "HOLIDAY SAMPLE · 15% OFF SELECT STYLES",
  navItems: ["Gift Guide", "Luggage", "Bags", "Wallets", "Accessories", "About Us"],
  menuGroups: [
    { title: "随身行李", items: ["Carry-On · $234 促销样本", "Carry-On Pro · $251 促销样本", "Compare Luggage"] },
    { title: "产品系列", items: ["Classic", "Hybrid", "Expandable", "Aluminum"] },
    { title: "购买保障", items: ["Limited lifetime warranty", "100-day trial", "退换条件与费用"] },
  ],
  plp: {
    breadcrumb: "Home / Luggage / Carry-On Luggage",
    searchLabel: "筛选旅行箱",
    searchPlaceholder: "搜索 Carry-On...",
    filters: [
      { id: "collection", title: "系列与功能", content: "Classic · Front pocket · Expandable · Zipperless · Aluminum" },
      { id: "compare", title: "同页比较", content: "PLP 同时列出产品系列、价格、配色和 Compare Luggage 区块，适合核对功能差别。" },
    ],
    collectionTitle: "Carry-On Luggage",
    swatchLabel: "颜色",
  },
  products: [
    { id: "carry-on", name: "Carry-On", price: "$234 · 原价 $275", unitPrice: 234, tag: "Classic · 14 colours", leadTime: "Limited lifetime warranty · 100-day trial", swatches: colors },
    { id: "carry-on-pro", name: "Carry-On Pro", price: "$251 · 原价 $295", unitPrice: 251, tag: "Front pocket · 14 colours", leadTime: "2026-12-04 US 促销样本", swatches: colors },
  ],
  pdpSpecs: {
    title: "Carry-On",
    badgePrimary: "$234 USD · 促销快照",
    badgeSecondary: "Desert Taupe · 10 left in stock",
    variants: [
      { id: "classic", label: "Classic · 标准硬壳", unitPrice: 234 },
      { id: "pro", label: "Pro · 前置收纳", unitPrice: 251 },
    ],
    defaultVariantId: "classic",
    defaultSwatchId: "desert-taupe",
    variantLabel: "Change Model",
    swatchLabel: "Selected color",
    secondaryCtaLabel: "查看 SPECS 与 WARRANTY & RETURNS",
    installmentText: "Zero interest · 4 payments, or from $21.10/mo with Shop Pay（Desert Taupe 页面样本）",
    craftTitle: "型号、颜色和库存必须一起表达",
    swatches: colors,
    craftCopy: "无 variant 的一次移动采集显示 SOLD OUT；带 variant 的可售样本显示 ADD TO CART 与 10 left in stock。两者均指向 Desert Taupe，演示将型号、颜色、价格与库存绑定在同一购买区。",
    deliveryCopy: "PDP 展示 limited lifetime warranty、100-day trial 与 contiguous US / Canada 行李免邮；FAQ 要求在家全新未使用、原包装和照片，标准退货费 $25。",
  },
  cart: {
    itemName: "Carry-On",
    itemVariant: "Desert Taupe · Classic",
    unitPrice: 234,
    freeThreshold: 234,
    thresholdCopy: " contiguous US / Canada 行李免邮；其他地区需另查。",
    supportBtnLabel: "核对退货条件",
    showProgress: false,
    notice: "抽象演示使用 2026-12-04 促销快照，不承诺当前价格或库存。",
    includedTitle: "购买区信息",
    includedItems: ["型号与颜色", "当前可售状态", "试用与保修细则入口"],
  },
  checkout: { postalHelperText: "用于演示地区资格校验，不连接真实支付。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "邮箱登录 / 连接验证状态抽象",
    itemTitle: "Carry-On · Desert Taupe",
    orderNote: "移动端到达邮箱登录页；桌面采集遇到连接验证，未绕过。",
    secondaryActionLabel: "查看订单与售后政策",
  },
};

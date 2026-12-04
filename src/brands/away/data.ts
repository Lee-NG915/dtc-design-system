import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "jet-black", name: "Jet Black", material: "Classic polycarbonate", hex: "#242424" },
  { id: "navy-blue", name: "Navy Blue", material: "Classic polycarbonate", hex: "#25374B" },
  { id: "coast-blue", name: "Coast Blue", material: "Classic polycarbonate", hex: "#91B4C5" },
  { id: "blush-pink", name: "Blush Pink", material: "Classic polycarbonate", hex: "#D5B5B0" },
];

export const awayData: BrandFunnelData = {
  brandName: "Away",
  announcement: "15% OFF 2 ITEMS · 20% OFF 3+ ITEMS · 页面样本",
  navItems: ["Best Sellers", "Luggage", "Bags", "Accessories", "New Arrivals"],
  menuGroups: [
    { title: "随身行李", items: ["The Carry-On · $275", "The Carry-On Flex · $325", "Compare Carry-Ons"] },
    { title: "买前核对", items: ["尺寸与容量", "箱体与收纳结构", "航空公司限制"] },
    { title: "试用与售后", items: ["100 天退换", "LifetimeCare™", "订单追踪"] },
  ],
  plp: {
    breadcrumb: "Home / Luggage / Carry-On Luggage",
    searchLabel: "查找型号",
    searchPlaceholder: "搜索 Carry-On...",
    filters: [
      { id: "format", title: "箱体结构", content: "Classic · Flex · Softside · Aluminum" },
      { id: "size", title: "尺寸与航空限制", content: "在付款前核对包含轮子和把手的外部尺寸，以及所乘航空公司的限制。" },
    ],
    collectionTitle: "Carry-On Luggage",
    swatchLabel: "颜色",
  },
  products: [
    { id: "carry-on", name: "The Carry-On", price: "$275", unitPrice: 275, tag: "Classic hardshell", leadTime: "100-day returns · LifetimeCare™", swatches: colors },
    { id: "carry-on-flex", name: "The Carry-On Flex", price: "$325", unitPrice: 325, tag: "Expandable", leadTime: "Expandable packing capacity", swatches: colors },
  ],
  pdpSpecs: {
    title: "The Carry-On",
    badgePrimary: "$275 · 2026-12-04 US sample",
    badgeSecondary: "Jet Black",
    variants: [
      { id: "classic", label: "Classic · 标准硬壳", unitPrice: 275 },
      { id: "flex", label: "Flex · 可扩展硬壳", unitPrice: 325 },
    ],
    defaultVariantId: "classic",
    defaultSwatchId: "jet-black",
    variantLabel: "型号",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对尺寸与容量",
    installmentText: "0% APR · or from $24.82/mo with Shop Pay（Jet Black 页面样本）",
    craftTitle: "先确认适配，再看箱体美图",
    swatches: colors,
    craftCopy: "演示组件将外部尺寸、重量、容量、收纳结构和航空限制放在同一核对区；具体数值须从当前官方规格页读取，不由视觉稿推测。",
    deliveryCopy: "官网公开 100 天免费退换；仅限未使用且需原包装，个性化商品不可退，美/加/英提供预付标签，原始运费不退。以当前政策为准。",
  },
  cart: {
    itemName: "The Carry-On",
    itemVariant: "Jet Black · Classic",
    unitPrice: 275,
    freeThreshold: 275,
    thresholdCopy: "行李订单免标准运费；以当前地区政策为准。",
    supportBtnLabel: "查看退换与保修",
    showProgress: false,
    notice: "抽象演示，不代表真实购物车；未提交任何订单或个人资料。",
    includedTitle: "买前确认",
    includedItems: ["外部尺寸与容量", "100 天退换适用条件", "LifetimeCare™ 覆盖边界"],
  },
  checkout: { postalHelperText: "用于演示地区与运费校验，不连接真实支付。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "邮箱登录流程抽象",
    itemTitle: "The Carry-On · Jet Black",
    orderNote: "公开账户页仅观察到邮箱登录入口，未提交账号信息。",
    secondaryActionLabel: "查看保修与退换指引",
  },
};

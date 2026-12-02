import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const cruiserColors = [
  { id: "black", name: "Black", material: "本次配置器实测色", hex: "#1D1D1D" },
  { id: "sand", name: "Sand", material: "官方 PDP 变体", hex: "#E8E1D2" },
  { id: "dawn", name: "Dawn", material: "官方 PDP 变体 · Last chance", hex: "#E3B2B6" },
];

export const cowboyData: BrandFunnelData = {
  brandName: "Cowboy",
  announcement: "Circular certified refurbished from €2,398",
  navItems: ["E-bikes", "AdaptivePower", "Connect", "Leasing", "Stores", "Circular"],
  currencySymbol: "€",
  defaultTransparentHeader: true,
  menuGroups: [
    { title: "车型与选配", items: ["Cruiser / Cruiser ST", "Cross / Cross ST", "颜色与后置货架"] },
    { title: "试骑与服务", items: ["免费预约试骑", "200+ service locations", "Care 与防盗保险"] },
    { title: "购买支持", items: ["交付与退货政策", "Leasing 与分期", "订单物流查询"] },
  ],
  plp: {
    breadcrumb: "Home / E-bikes",
    searchLabel: "筛选车型",
    searchPlaceholder: "搜索 Cruiser / Cross...",
    filters: [
      { id: "ride", title: "骑行姿态", content: "Cruiser 直立舒适 · Cross 运动与长续航" },
      { id: "color", title: "颜色与配置", content: "Black · Sand · Dawn · 后置货架选项" },
    ],
    collectionTitle: "E-bikes",
    swatchLabel: "颜色",
  },
  products: [
    {
      id: "cruiser",
      name: "Cruiser",
      price: "From €3,299",
      unitPrice: 3299,
      tag: "Last chance for Dawn",
      leadTime: "Delivery in February 2027",
      swatches: cruiserColors,
    },
    {
      id: "cross",
      name: "Cross",
      price: "€3,999",
      unitPrice: 3999,
      tag: "Dual suspension",
      leadTime: "Long range · City and beyond",
      swatches: [{ id: "black", name: "Black", material: "本次页面展示色", hex: "#1D1D1D" }],
    },
  ],
  pdpSpecs: {
    title: "Cruiser",
    badgePrimary: "Last chance for Dawn",
    badgeSecondary: "2-year warranty",
    variants: [
      { id: "b", label: "B · 无后置货架", unitPrice: 3299 },
      { id: "a", label: "A · 含后置货架", unitPrice: 3418 },
    ],
    defaultVariantId: "b",
    variantLabel: "配置",
    swatchLabel: "颜色",
    secondaryCtaLabel: "免费预约试骑",
    showInstallment: false,
    craftTitle: "核心配置与骑行体验",
    swatches: cruiserColors,
    craftCopy: "AdaptivePower™、可拆卸电池、碳带、液压碟刹与 GPS tracking；本次 Cruiser 样本为 19.3kg、40–90km 续航。",
    deliveryCopy: "配置器、购物车与结账均保留 February 2027；200+ service locations · 14-day return · 2-year warranty。",
  },
  cart: {
    itemName: "Cruiser Black",
    itemVariant: "Black / B / EU",
    unitPrice: 3299,
    freeThreshold: 0,
    thresholdCopy: "",
    supportBtnLabel: "咨询专家",
    showProgress: false,
    notice: "Expected delivery: February 2027 · Shipping calculated at checkout",
  },
  checkout: {
    postalHelperText: "用于计算配送方式与运费；本次实测结账保留 Target delivery: February 2027。",
  },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "Target delivery · February 2027",
    itemTitle: "Cruiser · Black / B / EU",
    orderNote: "基于公开页面 Tokens 的抽象演示，不代表真实订单或履约状态。",
    secondaryActionLabel: "预约试骑",
  },
};

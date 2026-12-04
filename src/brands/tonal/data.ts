import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const tonalBlack = { id: "black", name: "Black", material: "Tonal 2 本次实测外观", hex: "#1C1C1A" };

export const tonalData: BrandFunnelData = {
  brandName: "Tonal",
  announcement: "Black Friday Encore · Save $1,200 on Tonal 2（本次快照）",
  navItems: ["Shop", "Experience", "Learn", "Membership", "Installation"],
  currencySymbol: "$",
  defaultTransparentHeader: false,
  menuGroups: [
    { title: "设备与方案", items: ["Tonal 2", "Tonal 2 Glacier", "Tonal 1 Refurbished"] },
    { title: "总拥有成本", items: ["Essentials / Ultimate 配件", "$59.95/月会员", "安装起价 $295"] },
    { title: "体验与支持", items: ["Book a demo", "墙面与空间要求", "Warranty / Returns"] },
  ],
  plp: {
    breadcrumb: "Home / Performance Shop",
    searchLabel: "筛选设备与配件",
    searchPlaceholder: "搜索 Tonal 2 / Accessories...",
    filters: [
      { id: "type", title: "设备与配件", content: "Tonal 2 · Essentials · Ultimate · Performance Shop" },
      { id: "cost", title: "成本类型", content: "硬件 · 配件 · 会员 · 安装与交付" },
    ],
    collectionTitle: "Performance Shop",
    swatchLabel: "外观",
  },
  products: [
    { id: "tonal-2", name: "Tonal 2", price: "$3,095", unitPrice: 3095, tag: "Save $1,200", leadTime: "Installation typically 2–4 weeks", swatches: [tonalBlack] },
    { id: "essentials", name: "Essential Accessories Bundle", price: "$495", unitPrice: 495, tag: "Unlock 300+ moves", leadTime: "PDP 默认选中的配件包", swatches: [tonalBlack] },
  ],
  pdpSpecs: {
    title: "Tonal 2",
    badgePrimary: "Save $1,200",
    badgeSecondary: "250 lb digital weight",
    variants: [
      { id: "none", label: "No Accessories", unitPrice: 3095 },
      { id: "essentials", label: "Essentials Bundle", unitPrice: 3590 },
      { id: "ultimate", label: "Ultimate Bundle", unitPrice: 3690 },
    ],
    defaultVariantId: "essentials",
    variantLabel: "配件方案（Buy）",
    swatchLabel: "外观",
    secondaryCtaLabel: "Book a demo",
    installmentText: "From $86/mo at 0% APR with Affirm · 需通过资格核验",
    craftTitle: "设备与训练能力",
    swatches: [tonalBlack],
    craftCopy: "250lb 数字阻力、Smart View 姿态反馈与 340+ 动作。配件用于解锁完整训练功能，购买与租赁在 PDP 分开选择。",
    deliveryCopy: "Membership $59.95/月 + 税，12 个月初始承诺；安装 $295 起，通常 2–4 周，需墙面兼容与地址确认。",
  },
  cart: {
    itemName: "Tonal 2 + Essentials Accessories",
    itemVariant: "Buy · Essentials Bundle",
    unitPrice: 3590,
    freeThreshold: 0,
    thresholdCopy: "",
    supportBtnLabel: "咨询专家",
    showProgress: false,
    notice: "硬件与配件小计 $3,590 · 会员和安装未并入当前首步摘要",
    includedTitle: "本次配置拆分",
    includedItems: ["Tonal 2 · $3,095", "Essential Accessories Bundle · $495"],
  },
  checkout: { postalHelperText: "地址用于确认配送、墙面安装可用性与最终费用；示例表单，不提交。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "安装后激活会员",
    itemTitle: "Tonal 2 · Essentials Bundle",
    orderNote: "基于公开页面 Tokens 的抽象演示，不代表真实订单或会员状态。",
    secondaryActionLabel: "查看安装要求",
  },
};

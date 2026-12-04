import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const h100Swatches = [
  { id: "infinite-black", name: "Infinite Black", material: "阳极氧化铝 + 羊皮耳垫", hex: "#191817" },
  { id: "hourglass-sand", name: "Hourglass Sand", material: "暖沙阳极铝 + 浅色真皮", hex: "#DDD5C7" },
  { id: "nordic-slate", name: "Nordic Slate", material: "深石板蓝金属工艺（实测色卡）", hex: "#26333F" },
  { id: "ceramic-white", name: "Ceramic Pearl", material: "浅陶白配 #ACA69F 描边（实测色卡）", hex: "#FFFFFF" },
];

export const bangOlufsenData: BrandFunnelData = {
  brandName: "BANG & OLUFSEN",
  announcement: "ICONIC QUALITY SINCE 1925 · COMPLIMENTARY SHIPPING & EXTENDED WARRANTY",
  navItems: ["Speakers", "Headphones", "Televisions", "Soundbars", "Explore", "Stores"],
  currencySymbol: "$",
  defaultTransparentHeader: true,
  menuGroups: [
    { title: "头戴与入耳耳机", items: ["Beoplay H100", "Beoplay HX", "Beoplay Eleven"] },
    { title: "工艺与声学", items: ["Optimised for Dolby Atmos", "Modular Longevity Design", "Iconic Since 1925"] },
    { title: "尊享服务", items: ["预约线下声学门店体验", "延长质保与部件替换", "私人顾问咨询"] },
  ],
  plp: {
    breadcrumb: "Home / Headphones",
    searchLabel: "筛选声学系列",
    searchPlaceholder: "搜索 Beoplay H100 / HX...",
    filters: [
      { id: "craft", title: "声学与定位", content: "Dolby Atmos 优化 · 自适应降噪 · 空间音频" },
      { id: "finish", title: "金属与皮革饰面", content: "Infinite Black · Hourglass Sand · Nordic Slate" },
    ],
    collectionTitle: "All headphones (14)",
    swatchLabel: "饰面材质",
  },
  products: [
    {
      id: "beoplay-h100",
      name: "Beoplay H100",
      price: "From $2,200",
      unitPrice: 2200,
      tag: "Flagship · Dolby Atmos",
      leadTime: "Complimentary delivery",
      swatches: h100Swatches,
    },
    {
      id: "beoplay-hx",
      name: "Beoplay HX",
      price: "$599",
      unitPrice: 599,
      tag: "Comfortable ANC",
      leadTime: "In stock · Ships in 1–3 days",
      swatches: h100Swatches.slice(0, 2),
    },
  ],
  pdpSpecs: {
    title: "BEOPLAY H100",
    badgePrimary: "Dolby Atmos",
    badgeSecondary: "Iconic Since 1925",
    variants: [
      { id: "standard", label: "Beoplay H100 · 标准礼盒含真皮收纳包", unitPrice: 2200 },
      { id: "care", label: "Beoplay H100 · 含延长部件养护计划", unitPrice: 2450 },
    ],
    defaultVariantId: "standard",
    variantLabel: "版本",
    swatchLabel: "饰面材质",
    secondaryCtaLabel: "预约线下试听",
    showInstallment: true,
    craftTitle: "丹麦声学工艺与可替换结构",
    swatches: h100Swatches,
    craftCopy: "40mm 定制钛金属驱动单元，针对杜比全景声深度调校；阳极氧化铝触控玻璃面板与羊皮头梁，关键部件支持模块化更换以延长使用寿命。",
    deliveryCopy: "包含尊享免邮配送、全球官方门店试听预约及品牌延长质保服务。",
  },
  cart: {
    itemName: "Beoplay H100",
    itemVariant: "Infinite Black · 标准礼盒",
    unitPrice: 2200,
    freeThreshold: 0,
    thresholdCopy: "",
    supportBtnLabel: "预约专属顾问",
    showProgress: false,
    notice: "Complimentary insured shipping · 30-day return window · 官方延长质保",
  },
  checkout: {
    postalHelperText: "用于校验保价配送区域与线下门店自提选项（示例表单，非真实结账）。",
  },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "Iconic Since 1925 · 尊享会员档案演示",
    itemTitle: "Beoplay H100 · Infinite Black",
    orderNote: "基于公开页面 Tokens 的抽象演示，不代表真实订单或履约状态。",
    secondaryActionLabel: "查看质保与门店",
  },
};

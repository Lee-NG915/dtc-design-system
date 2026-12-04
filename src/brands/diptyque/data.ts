import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const roseEdp75 = [
  { id: "classic-75", name: "Classic 75 ml", material: "Eau de parfum · US$260", hex: "#F4F1D0" },
  { id: "holiday-75", name: "Holiday 75 ml", material: "同容量节日版 · US$260", hex: "#24354F" },
];
const roseEdt100 = [
  { id: "edt-100", name: "100 ml", material: "Eau de toilette · 不同浓度", hex: "#F8F8F8" },
];

export const diptyqueData: BrandFunnelData = {
  brandName: "Diptyque",
  announcement: "美国站样本 · Free UPS ground shipping on all orders · 2026-12-04",
  currencySymbol: "US$",
  navItems: ["Fragrances", "Candles & Home", "Bath & Body", "Gifts"],
  menuGroups: [
    { title: "香水品类", items: ["Eaux de parfum", "Eaux de toilette", "Discovery sets"] },
    { title: "买前核对", items: ["SKU ROSEP75C", "75ml · US$260", "Full transparency"] },
    { title: "服务条件", items: ["对应 trial sample", "线上未开封 30 天", "原包装与退款路径"] },
  ],
  plp: {
    breadcrumb: "Home / Fragrances / Eau Rose",
    searchLabel: "查找香水",
    searchPlaceholder: "搜索 Eau Rose...",
    filters: [
      { id: "concentration", title: "EDP 与 EDT 分开", content: "EDP 75ml 为 US$260；EDT 100ml 为 US$195。容量和浓度都不同，不作同款比价。" },
      { id: "edition", title: "版本与结构化数据", content: "主 PDP 的 Product JSON-LD 包含 SKU、GTIN、75ml、USD 260 与采样时 InStock。" },
    ],
    collectionTitle: "Eau Rose",
    swatchLabel: "版本",
  },
  products: [
    { id: "rose-edp", name: "Eau Rose · Eau de parfum", price: "US$260", unitPrice: 260, tag: "EDP · 75ml", leadTime: "Schema InStock 快照 · 非仓库盘点", swatches: roseEdp75 },
    { id: "rose-edt", name: "Eau Rose · Eau de toilette", price: "US$195", unitPrice: 195, tag: "EDT · 100ml", leadTime: "不同浓度 · 不与 EDP 混作同 SKU", swatches: roseEdt100 },
  ],
  pdpSpecs: {
    title: "Eau Rose",
    badgePrimary: "Eau de Parfum · US$260",
    badgeSecondary: "75 ml · SKU ROSEP75C",
    variants: [{ id: "75ml", label: "75 ml · US$260", unitPrice: 260 }],
    defaultVariantId: "75ml",
    defaultSwatchId: "classic-75",
    variantLabel: "已核验容量",
    swatchLabel: "版本",
    secondaryCtaLabel: "核对对应 trial sample",
    installmentText: "PDP 观测到 PayPal Pay in 4 文案；此处不连接支付或审批。",
    craftTitle: "Full transparency 与官方描述",
    swatches: roseEdp75,
    craftCopy: "官网描述列出玫瑰、洋甘菊、荔枝与洋蓟等信息，并提供 Full transparency 内容；本组件不验证实物香气、留香或喜好。",
    deliveryCopy: "页面写有 Free UPS ground shipping 与 Free returns；线上未开封商品 30 天退款需原状态和原包装。帮助中心本次 403，未补写配送时效。",
  },
  cart: {
    itemName: "Eau Rose · EDP",
    itemVariant: "75 ml · ROSEP75C · 页面快照",
    unitPrice: 260,
    freeThreshold: 0,
    thresholdCopy: "Free UPS ground shipping 以当前美国站政策为准。",
    supportBtnLabel: "核对未开封退货",
    showProgress: false,
    notice: "抽象演示，不代表真实购物车；未加购、未提交订单或个人资料。",
    includedTitle: "买前确认",
    includedItems: ["每单香水对应 trial sample 的政策文案", "线上未开封商品 30 天窗口", "原始状态、原包装与退货流程"],
  },
  checkout: { postalHelperText: "仅演示地区与输入状态，不连接真实运费、库存或支付。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "账户登录流程抽象",
    itemTitle: "Eau Rose · EDP · 75ml",
    orderNote: "未登录官网账户；这里只展示共享组件的品牌适配。",
    secondaryActionLabel: "查看线上退货条件",
  },
};

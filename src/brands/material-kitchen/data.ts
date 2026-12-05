import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "cool-neutral", name: "Cool Neutral", material: "Composite handle · Japanese high-carbon stainless steel", hex: "#E2D3C4" },
  { id: "almost-black", name: "Almost Black", material: "Composite handle · Japanese high-carbon stainless steel", hex: "#161010" },
];

export const materialKitchenData: BrandFunnelData = {
  brandName: "Material",
  announcement: "Free shipping on orders over $100 · 2026-12-05 snapshot",
  navItems: ["Shop", "Search", "Bestsellers", "Gallery", "About"],
  currencySymbol: "$",
  menuGroups: [
    { title: "Knives", items: ["The 8\" Knife · $105", "The Trio of Knives · $195", "The Knives + Stand · $295"] },
    { title: "规格与护理", items: ["8\" blade · 13.5\" total", "Full tang · 13° edge", "Hand-wash recommended"] },
    { title: "证据边界", items: ["C 级跨市场", "库存未验证", "退换与质保全文未采集"] },
  ],
  plp: {
    breadcrumb: "Home / Knives",
    searchLabel: "筛选刀具与套装",
    searchPlaceholder: "搜索 knives...",
    filters: [
      { id: "format", title: "单品与套装", content: "$105 是 The 8\" Knife 单刀；PLP 套装仅核到名称和价格，未核具体内容。" },
      { id: "care", title: "结构与护理", content: "PDP 自述 full tang、Japanese high-carbon stainless steel、composite handle，并建议手洗。" },
    ],
    collectionTitle: "Knives",
    swatchLabel: "Color",
  },
  products: [
    { id: "8-knife", name: "The 8\" Knife", price: "$105", unitPrice: 105, tag: "Single · Cool Neutral", leadTime: "8\" blade · 13.5\" total", swatches: colors },
    { id: "trio", name: "The Trio of Knives", price: "$195", unitPrice: 195, tag: "Set · was $225", leadTime: "PLP 标价 · 套装内容未验证", swatches: colors },
    { id: "knives-stand", name: "The Knives + Stand", price: "$295", unitPrice: 295, tag: "Set · was $335", leadTime: "PLP 标价 · 套装内容未验证", swatches: colors },
    { id: "luxury-bundle", name: "The Luxury Knife Bundle", price: "$395", unitPrice: 395, tag: "Set · was $460", leadTime: "PLP 标价 · 套装内容未验证", swatches: colors },
  ],
  pdpSpecs: {
    title: "The 8\" Knife",
    badgePrimary: "$105 · Cool Neutral",
    badgeSecondary: "库存未验证 · C 级",
    variants: [{ id: "8-inch", label: "8\" blade · 13.5\" total", unitPrice: 105 }],
    defaultVariantId: "8-inch",
    defaultSwatchId: "cool-neutral",
    variantLabel: "Dimensions",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对结构、护理与政策缺口",
    showInstallment: false,
    craftTitle: "钢材、全龙骨与护理",
    swatches: colors,
    craftCopy: "官网自述 Japanese high-carbon and stainless steel、matte stain-resistant composite handle、full tang、8 英寸刃长、13.5 英寸总长、13° 刃角；Care 为 Hand-wash recommended。以上不是本研究实物测试。",
    deliveryCopy: "首页与空车显示订单满 $100 免邮及 Shipping, taxes, & promos calculated at checkout。适用商品、地区、时效、最终费用、退换和质保完整条件均未验证。",
  },
  cart: {
    itemName: "The 8\" Knife",
    itemVariant: "Cool Neutral · 8\" blade",
    unitPrice: 105,
    freeThreshold: 100,
    thresholdCopy: "空车显示 Cart 0、$100 left for free shipping 和 Checkout $0；未添加商品。",
    supportBtnLabel: "退换与质保完整条件待验证",
    showProgress: false,
    notice: "C 级跨市场快照；$0 空车按钮不等于真实订单或支付状态。",
    includedTitle: "空车证据边界",
    includedItems: ["Cart 0", "Checkout $0 ≠ 真实订单", "库存 / 运费 / 支付未验证"],
  },
  checkout: { postalHelperText: "空车直访回首页；没有真实结账表单证据，不连接物流、折扣或支付。" },
  account: {
    orderNumber: "账户页未捕获",
    orderStatus: "重定向 shopify.com · host rejected",
    itemTitle: "The 8\" Knife · 仅研究语境",
    orderNote: "账户双端在 host 校验处停止且无截图；登录字段和机制未知，未提交任何凭据。",
    secondaryActionLabel: "不猜测登录机制",
  },
};

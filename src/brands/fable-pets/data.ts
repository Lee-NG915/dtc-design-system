import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "blush", name: "Blush", material: "Coated webbing · aluminum hardware", hex: "#F6D7C7" },
  { id: "light-blue", name: "Light Blue", material: "Coated webbing · aluminum hardware", hex: "#B0C2D2" },
  { id: "slate", name: "Slate", material: "Coated webbing · aluminum hardware", hex: "#464B4E" },
  { id: "black", name: "Black", material: "Coated webbing · aluminum hardware", hex: "#101820" },
  { id: "light-grey", name: "Light Grey", material: "Coated webbing · aluminum hardware", hex: "#BBBABF" },
  { id: "tan", name: "Tan", material: "Coated webbing · aluminum hardware", hex: "#C8BCA4" },
];

export const fablePetsData: BrandFunnelData = {
  brandName: "Fable",
  announcement: "20% OFF with code HOLIDAY2026 · PDP still $49 · code not tested",
  navItems: ["Shop", "Sets", "Our Story", "Pet Gear Quiz", "Real Pets"],
  menuGroups: [
    { title: "出行产品", items: ["Signature Leash · $49", "Magic Link · 多功能款", "Walk Set · 套装"] },
    { title: "适配与使用", items: ["XS/S · M · L/XL", "按体重与尺寸选择", "涂层织带与安全扣说明"] },
    { title: "服务", items: ["30 天非家具退换", "Support FAQ", "账户与订单查询"] },
  ],
  plp: {
    breadcrumb: "Home / Walk",
    searchLabel: "按宠物需求筛选",
    searchPlaceholder: "搜索 walk products...",
    filters: [
      { id: "pet", title: "宠物属性", content: "Age range · Breed · Weight；筛选先于品牌故事。" },
      { id: "need", title: "使用需求", content: "Pain points · Activity · Lifestyle；Magic Link 与 Walk Set 不和 Signature 单品混比。" },
    ],
    collectionTitle: "Walk",
    swatchLabel: "Color",
  },
  products: [
    { id: "signature-leash", name: "Signature Leash", price: "$49", unitPrice: 49, tag: "Blush / M · InStock", leadTime: "Single coated-webbing leash", swatches: colors },
    { id: "magic-link", name: "Magic Link®", price: "$79", unitPrice: 79, tag: "Multi-function", leadTime: "PLP context · excluded from duel", swatches: colors },
  ],
  pdpSpecs: {
    title: "Signature Leash",
    badgePrimary: "$49 · no PDP markdown shown",
    badgeSecondary: "Blush · M · InStock",
    variants: [
      { id: "xs-s", label: 'XS/S · 5/8" × 48"', unitPrice: 49 },
      { id: "m", label: 'M · 1" × 50"', unitPrice: 49 },
    ],
    defaultVariantId: "m",
    defaultSwatchId: "blush",
    variantLabel: "Size（Blush L/XL 本次 OutOfStock，未作为可选演示）",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对尺寸与材质",
    installmentText: "4 interest-free payments of $12.25 with Afterpay（Blush / M 截图）",
    craftTitle: "材质、扣具与护理",
    swatches: colors,
    craftCopy: "涂层织带、哑光黑色铝合金硬件，织带由五金螺栓固定；用干净布去除污物和液体，Support FAQ 将 Leashes 列为手洗。PDP 同页 300lbs / 350lbs 两种文案不一致，均不作为实测安全值。",
    deliveryCopy: "非家具商品支持 30 天退换；Support 与 Refund Policy 均写 no questions asked。美国本土 contiguous US 配送，现货非家具通常 2–3 个工作日发出；最终运费与折扣资格未在结账验证。",
  },
  cart: {
    itemName: "Signature Leash",
    itemVariant: "Blush · M · 1 in × 50 in",
    unitPrice: 49,
    freeThreshold: 0,
    thresholdCopy: "Schema 标记 US Standard shipping $0；空车未进入结账，不将 Schema 当作最终运费承诺。",
    supportBtnLabel: "查看 30 天退换与配送",
    showProgress: false,
    notice: "抽象演示；未添加真实商品，未输入 HOLIDAY2026 或其他优惠码。",
    includedTitle: "当前变体核对",
    includedItems: ["Blush / M · InStock", "$49 · 2026-12-04", "M 建议 21–50 lbs", "30 天非家具退换"],
  },
  checkout: { postalHelperText: "仅演示公开字段与地区校验，不连接真实物流、折扣或支付。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "主站邮箱 + 密码登录",
    itemTitle: "Signature Leash · Blush / M",
    orderNote: "公开账户页包含 Login 与 Reset password；未提交账号、邮箱或密码。",
    secondaryActionLabel: "查看订单支持",
  },
};

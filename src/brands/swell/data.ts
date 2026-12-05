import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

/** Values extracted from inline homepage CSS; none are inferred bottle colourways. */
export const swellUiColors = [
  { id: "ui-ink", name: "UI Text Black", material: "Homepage inline token · not a bottle swatch", hex: "#000000" },
  { id: "ui-button", name: "UI Primary Button", material: "26 26 26 · not a bottle swatch", hex: "#1A1A1A" },
  { id: "ui-secondary", name: "UI Secondary Blue", material: "2 54 255 · not a bottle swatch", hex: "#0236FF" },
  { id: "ui-surface", name: "UI Surface", material: "Homepage inline token · not a bottle swatch", hex: "#FFFFFF" },
];

export const swellHomeProducts = [
  { id: "glass-original-18", name: "The 18oz Glass Original Bottle", copy: "Pure glass. Zero plastic. Crisp, clean sips every time.", price: null, cta: "SHOP NOW" },
  { id: "glass-travel-chambray", name: "Glass+ 19oz Travel Tumbler | Chambray", copy: "首页其他品类；不参与 Original Bottle 比价", price: "$40", cta: "Shop Now" },
  { id: "glass-food-lilac", name: "Glass+ 15oz Food Jar | Lilac Match", copy: "食品容器；不参与饮水杯同档比较", price: "$35", cta: "Shop Now" },
];

export const swellData: BrandFunnelData = {
  brandName: "S'well",
  announcement: "首页静态 HTML · 英文 / $ / USD 配置 · PDP 429 后停止",
  navItems: ["New", "Glass", "Drinkware", "Food Storage", "Travel & Home"],
  menuGroups: [
    { title: "首页分类", items: ["Glass", "Drinkware", "Food Storage", "Travel & Home"] },
    { title: "代表文案", items: ["18oz Glass Original Bottle", "Pure glass. Zero plastic.", "SHOP NOW"] },
    { title: "证据边界", items: ["PDP HTTP 429", "价格与库存未采集", "杯盖与饮用机制未采集"] },
  ],
  plp: {
    breadcrumb: "S'well / Original Bottles · not collected",
    searchLabel: "PLP 未采集",
    searchPlaceholder: "无可用列表样本",
    filters: [{ id: "blocked", title: "采集停止", content: "候选 PDP 返回 429；PLP、筛选、列表库存和双端布局均未验证。" }],
    collectionTitle: "Original Bottles · 未采集",
    swatchLabel: "商品色卡未采集",
  },
  products: [],
  pdpSpecs: {
    title: "The 18oz Glass Original Bottle · PDP 429",
    badgePrimary: "价格未采集",
    badgeSecondary: "HTTP 429 · local_rate_limited",
    variants: [{ id: "unavailable", label: "PDP 变体未采集", unitPrice: 0 }],
    defaultVariantId: "unavailable",
    defaultSwatchId: "ui-button",
    variantLabel: "无 PDP 变体；unitPrice=0 只是类型占位，不是价格",
    swatchLabel: "UI tokens · 非商品颜色",
    primaryCtaMode: "notify",
    primaryCtaLabel: "PDP not collected",
    showInstallment: false,
    craftTitle: "仅首页材质营销文案",
    swatches: swellUiColors,
    craftCopy: "首页写 Pure glass. Zero plastic. Crisp, clean sips every time.；不推断杯盖、饮口、保温或防漏。",
    deliveryCopy: "只有 FREE SHIPPING on orders over $30 (See Details) 横幅和政策入口；具体条款未采集。",
  },
  cart: {
    itemName: "购物车未采集",
    itemVariant: "无商品或订单数据",
    unitPrice: 0,
    freeThreshold: 0,
    thresholdCopy: "首页 $30 横幅不是已验证的购物车或结账运费。",
    supportBtnLabel: "购物车表单未采集",
    showProgress: false,
    notice: "unitPrice=0 与 freeThreshold=0 均为类型占位，不表示免费或零元订单。",
    includedTitle: "当前事实",
    includedItems: ["首页 HTTP 200", "候选 PDP HTTP 429", "其余漏斗未请求"],
  },
  checkout: { postalHelperText: "结账表单未采集；不使用地址、折扣或支付假设。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "账户表单未采集",
    itemTitle: "S'well account",
    orderNote: "PDP 429 后停止；未请求账户页，未提交凭据。",
    secondaryActionLabel: "账户表单未采集",
  },
};

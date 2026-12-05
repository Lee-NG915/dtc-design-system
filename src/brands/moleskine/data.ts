import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const sapphire = { id: "sapphire-blue", name: "Sapphire Blue", material: "Hard cover · Large · Dotted", hex: "#2B4B7A" };
const ivory = { id: "ivory-paper", name: "Ivory Paper", material: "70 g/m² · acid-free", hex: "#F5EEDC" };

export const moleskineData: BrandFunnelData = {
  brandName: "Moleskine",
  announcement: "United States (English) · Classic Large Dotted · USD 26.00 · 2026-12-05",
  navItems: ["Notebooks", "Planners", "Moleskine Smart", "Personalize"],
  currencySymbol: "$",
  menuGroups: [
    { title: "固定样本", items: ["Classic Notebook Hard Cover", "Sapphire Blue · Large", "Dotted · 5 × 8.25 in"] },
    { title: "纸张与结构", items: ["70 g/m² ivory acid-free", "Lies flat / opens at 180° 官网自述", "页数与装订结构未明示"] },
    { title: "服务", items: ["USD 75 免运门槛", "14 天联系退货", "EU 24 / Extra-EU 12 个月商业保修"] },
  ],
  plp: {
    breadcrumb: "Home / Notebooks",
    searchLabel: "筛选笔记本",
    searchPlaceholder: "搜索尺寸或内页...",
    filters: [
      { id: "color", title: "Color", content: "Sapphire Blue 与黑色同规格分开；黑色显示 Sold Out / Notify me。" },
      { id: "format", title: "Size / Layout", content: "Large 5 × 8.25 in · Dotted；不取 The Original 系列起价。" },
    ],
    collectionTitle: "Notebooks · 固定 SKU 样本",
    swatchLabel: "Color",
  },
  products: [
    { id: "sapphire-large", name: "Classic Notebook · Sapphire Blue", price: "$26.00", unitPrice: 26, tag: "Large · Dotted · Add to bag", leadTime: "5 × 8.25 in", swatches: [sapphire, ivory] },
    { id: "black-large", name: "Classic Notebook · Black", price: "$26.00", unitPrice: 26, tag: "Same size/layout · Sold Out", leadTime: "Notify me state", swatches: [{ id: "black", name: "Black", material: "Same size/layout reference", hex: "#111111" }, ivory] },
  ],
  pdpSpecs: {
    title: "Classic Notebook · Hard Cover, Sapphire Blue",
    badgePrimary: "USD 26.00",
    badgeSecondary: "Large 5 × 8.25 in · Dotted",
    variants: [{ id: "large-dotted", label: "Large · Dotted · Sapphire Blue", unitPrice: 26 }],
    defaultVariantId: "large-dotted",
    defaultSwatchId: "sapphire-blue",
    variantLabel: "Size / Layout",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对尺寸、页数与退货",
    showInstallment: false,
    craftTitle: "纸张与装订",
    swatches: [sapphire, ivory],
    craftCopy: "当前 PDP 写 ivory-colored 70 g/m² acid-free paper、rounded corners、elastic closure、ribbon bookmark、expandable pocket；lies flat / opens at 180° 为官网描述，页数与装订结构未明确披露。",
    deliveryCopy: "美国站标准配送 USD 10 / 4–8 天，Express USD 25 / 3–5 天，USD 75 免运；收货后 14 天内联系并取得授权，退货运费不退，个性化商品除缺陷外不可退。",
  },
  cart: {
    itemName: "Your bag is empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 75,
    thresholdCopy: "USD 75 免运门槛来自配送 FAQ；空车未验证最终运费资格。",
    supportBtnLabel: "Shop notebooks",
    showProgress: false,
    notice: "unitPrice=0 是空车占位，不是商品价格。",
    includedTitle: "空袋可见事实",
    includedItems: ["Your bag is empty", "Shop", "USD 75 free-shipping threshold"],
  },
  checkout: { postalHelperText: "无商品直达 checkout 会回到 cart；没有真实地址、折扣或支付验证。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Login / Create account / Order status",
    itemTitle: "Moleskine account",
    orderNote: "公开页面提供登录、新客和无账户订单查询；未提交任何字段。",
    secondaryActionLabel: "账户入口仅本地演示",
  },
};

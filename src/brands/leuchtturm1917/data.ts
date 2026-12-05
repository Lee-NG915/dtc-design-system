import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const gold = { id: "gold", name: "Gold", material: "Hardcover · dotted · SKU 400433", hex: "#C9A768" };
const cream = { id: "paper", name: "Chamois Paper", material: "80 g/m² · FSC statement", hex: "#F2E8CF" };

export const leuchtturm1917Data: BrandFunnelData = {
  brandName: "LEUCHTTURM1917",
  announcement: "Medium A5 · 251 numbered pages · EUR 24.50 incl. VAT · 2026-12-05",
  navItems: ["Notebooks", "Planners", "Pens and storage", "Personalisation"],
  currencySymbol: "€",
  menuGroups: [
    { title: "固定样本", items: ["Medium A5 · SKU 400433", "Gold · Dotted", "145 × 210 mm"] },
    { title: "纸张与装订", items: ["80 g/m² chamois paper", "251 numbered pages", "Thread-bound / opens flat 官网自述"] },
    { title: "服务边界", items: ["5–10 working days on PDP", "30-day return vs 14-day withdrawal 分开引用", "个性化商品排除"] },
  ],
  plp: {
    breadcrumb: "Homepage / Notebooks",
    searchLabel: "查找笔记本",
    searchPlaceholder: "搜索型号或 SKU...",
    filters: [
      { id: "format", title: "Format", content: "Medium A5 145 × 210 mm；不把其他尺寸混入本次比价。" },
      { id: "paper", title: "Paper and ruling", content: "80 g/m² · dotted · 251 numbered pages。" },
    ],
    collectionTitle: "Notebooks · 固定 SKU 样本",
    swatchLabel: "Cover",
  },
  products: [
    { id: "medium-a5-gold", name: "Notebook Medium (A5) · Gold", price: "€24.50", unitPrice: 24.5, tag: "Item in stock · 5–10 working days", leadTime: "251 pages · 80 g/m²", swatches: [gold, cream] },
  ],
  pdpSpecs: {
    title: "Notebook Medium (A5), Hardcover, 251 numbered pages, Gold, dotted",
    badgePrimary: "EUR 24.50 incl. VAT",
    badgeSecondary: "SKU 400433 · LimitedAvailability",
    variants: [{ id: "a5-gold-dotted", label: "Medium A5 · Gold · Dotted · 251 pages", unitPrice: 24.5 }],
    defaultVariantId: "a5-gold-dotted",
    defaultSwatchId: "gold",
    variantLabel: "Fixed format",
    swatchLabel: "Cover",
    secondaryCtaLabel: "核对页数与退换口径",
    showInstallment: false,
    craftTitle: "纸张、页码与装订",
    swatches: [gold, cream],
    craftCopy: "官网写 80 g/m² slightly chamois、251 numbered pages、2 page markers、目录与可拆页；thread-bound 与 opens flat 是品牌描述，未做书写或耐久测试。",
    deliveryCopy: "PDP 写 Item in stock, delivery in 5–10 working days；条款 iframe 与 FAQ 另有不同时效。30 天商业退货与 14 天法定撤回是不同口径，均含条件与排除项。",
  },
  cart: {
    itemName: "Your shopping cart is empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 0,
    thresholdCopy: "空车只支持购物车状态；unitPrice=0 不是商品价格或订单金额。",
    supportBtnLabel: "Continue shopping",
    showProgress: false,
    notice: "EU 最低两年法定保障图不是额外商业保修。",
    includedTitle: "空车可见事实",
    includedItems: ["Empty cart", "Continue shopping", "EU legal guarantee graphic"],
  },
  checkout: { postalHelperText: "空车 checkout 仍是 Shopping cart；未观察到地址、运费或支付表单。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Login / Create account",
    itemTitle: "Customer account",
    orderNote: "公开登录与注册入口已采集；未输入或提交真实凭据。",
    secondaryActionLabel: "账户表单仅本地演示",
  },
};

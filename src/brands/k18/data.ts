import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const black = { id: "black", name: "Ink", material: "Computed UI value · not a hair shade", hex: "#000000" };
const lime = { id: "media-lime", name: "Product Media Lime", material: "Product media reference · not a UI button token", hex: "#D9EA00" };

export const k18Data: BrandFunnelData = {
  brandName: "K18",
  announcement: "United States · Leave-In Molecular Repair Hair Mask 50mL · USD 75.00",
  navItems: ["FUTUREIQ", "Shop Now", "Gift Guide", "Learn More", "Pro Site"],
  currencySymbol: "$",
  menuGroups: [
    { title: "固定样本", items: ["Full-Size Leave-In Molecular Repair Hair Mask", "50mL · $75.00", "100mL Jumbo · $120 separate"] },
    { title: "购买方式", items: ["One-time $75.00", "Subscribe shows $67.50", "Badge says Save up to 15%"] },
    { title: "使用方式", items: ["4-minute leave-in treatment", "Shampoo, do not condition", "Use for 4–6 washes, then as needed"] },
  ],
  plp: {
    breadcrumb: "Home / All Products",
    searchLabel: "筛选护发",
    searchPlaceholder: "搜索 product...",
    filters: [
      { id: "category", title: "Category", content: "All Products；候选 mask 的 $75 与 FutureIQ $120、AirWash $48、sets $24 分开。" },
      { id: "size", title: "Size", content: "50mL Full Size 为本次主样本；100mL $120 与 15mL $29 只作变体记录。" },
    ],
    collectionTitle: "All Products",
    swatchLabel: "Size",
  },
  products: [
    { id: "mask-50", name: "Full-Size Molecular Repair Hair Mask · 50mL", price: "$75.00", unitPrice: 75, tag: "50mL · one-time", leadTime: "Subscribe shows $67.50", swatches: [black, lime] },
  ],
  pdpSpecs: {
    title: "full-size leave-in molecular repair hair mask",
    badgePrimary: "USD 75.00",
    badgeSecondary: "50mL · Subscribe $67.50",
    variants: [{ id: "full-50", label: "Full Size · 50mL", unitPrice: 75 }, { id: "jumbo-100", label: "Jumbo Size · 100mL", unitPrice: 120 }, { id: "mini-15", label: "Mini Size · 15mL", unitPrice: 29 }],
    defaultVariantId: "full-50",
    defaultSwatchId: "black",
    variantLabel: "Size",
    swatchLabel: "UI reference",
    secondaryCtaLabel: "查看 4 分钟免洗步骤",
    installmentText: "4 payments from $13.05/mo with Shop · eligibility not tested",
    showInstallment: true,
    craftTitle: "使用步骤与页面自述",
    swatches: [black, lime],
    craftCopy: "页面步骤为 Shampoo, do not condition；towel-dry；apply 1–3 pumps；let sit 4 minutes；do not rinse；comb and style。品牌称 K18PEPTIDE clinically proven；本次未独立验证。",
    deliveryCopy: "顶部写 free returns, buy with confidence；Shipping & Returns 与 Warranty 入口存在。具体时限、费用、地区和排除项未完整展开核验。",
  },
  cart: {
    itemName: "Empty shopping bag",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 50,
    thresholdCopy: "购物车提示 $50 away from free shipping；空车没有已购商品或订单金额。",
    supportBtnLabel: "Continue shopping",
    showProgress: false,
    notice: "未加购、未输入地址或支付。",
    includedTitle: "空车可见事实",
    includedItems: ["Shopping bag steps", "$50 to free shipping", "No bag items"],
  },
  checkout: { postalHelperText: "空车 checkout 回首页；无真实联系、配送或支付字段。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Mobile sign in; desktop verification boundary",
    itemTitle: "K18 account",
    orderNote: "移动登录页显示 Email 与 Submit；桌面跳转出现 connection verification，未发布该截图。未提交凭据。",
    secondaryActionLabel: "账户表单仅本地演示",
  },
};

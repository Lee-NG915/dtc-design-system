import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const black = { id: "black", name: "Black", material: "Computed UI value · not a hair shade", hex: "#000000" };
const red = { id: "brand-red", name: "Brand Red", material: "Computed UI value · not a hair shade", hex: "#D91920" };

export const olaplexData: BrandFunnelData = {
  brandName: "OLAPLEX",
  announcement: "United States · N°.3PLUS Full Size 100mL · USD 34.00 · 2026-12-05",
  navItems: ["Holiday Gift Guide", "Shop", "Bestsellers", "Hair Quizzes", "Offers"],
  currencySymbol: "$",
  menuGroups: [
    { title: "固定样本", items: ["N°.3PLUS Complete Repair Treatment", "Full Size 100mL · $34", "Jumbo 250mL · $68 separate"] },
    { title: "购买方式", items: ["One-time $34.00", "Subscribe & Save 10% · $30.60", "Free Shipping on $50+"] },
    { title: "使用自述", items: ["3-minute pre-shampoo treatment", "Protein-free", "Brand claims separated from independent evidence"] },
  ],
  plp: {
    breadcrumb: "Home / Treatments",
    searchLabel: "筛选护理",
    searchPlaceholder: "搜索 treatment...",
    filters: [
      { id: "type", title: "Type", content: "Treatments collection；不把套装、洗发水或发油价格混入固定 No.3PLUS 规格。" },
      { id: "size", title: "Size", content: "Full Size 100mL 与 Jumbo 250mL 分开；PLP $34–$68 区间不替代 PDP 当前规格价。" },
    ],
    collectionTitle: "Treatments · 19 results",
    swatchLabel: "Size",
  },
  products: [
    { id: "no3plus-100", name: "N°.3PLUS Complete Repair Treatment · 100mL", price: "$34.00", unitPrice: 34, tag: "Full Size · one-time", leadTime: "Subscribe $30.60", swatches: [black, red] },
  ],
  pdpSpecs: {
    title: "N°.3PLUS Complete Repair Treatment Full Size",
    badgePrimary: "USD 34.00",
    badgeSecondary: "100mL · Subscribe $30.60",
    variants: [{ id: "full-100", label: "Full Size · 100mL", unitPrice: 34 }, { id: "jumbo-250", label: "Jumbo Size · 250mL", unitPrice: 68 }],
    defaultVariantId: "full-100",
    defaultSwatchId: "black",
    variantLabel: "Size",
    swatchLabel: "UI reference",
    secondaryCtaLabel: "查看 3 分钟洗前步骤",
    installmentText: "Pay over time for orders over $35 with Shop · eligibility not tested",
    showInstallment: true,
    craftTitle: "使用方式与页面自述",
    swatches: [black, red],
    craftCopy: "页面写 3-minute pre-shampoo treatment；品牌自述可 immediately repair damage、softer stronger hair、free of SLS/SLES、protein-free。这里只记录文案，不验证修护效果。",
    deliveryCopy: "PDP 与首页写 Free Shipping on $50+；Shipping / Returns 入口存在，本次未完整展开地区、费用、时限或排除项。",
  },
  cart: {
    itemName: "Your Cart is Empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 50,
    thresholdCopy: "空车抽屉显示 Continue Shopping；推荐商品 ADD 不属于已加购内容。",
    supportBtnLabel: "Continue Shopping",
    showProgress: false,
    notice: "未创建真实购物车，未验证运费、折扣或支付。",
    includedTitle: "空车可见事实",
    includedItems: ["Your Cart is Empty", "Continue Shopping", "Recommended products are not cart items"],
  },
  checkout: { postalHelperText: "空车 checkout 回首页；没有真实结账、配送或支付字段。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Email + password sign in",
    itemTitle: "OLAPLEX account",
    orderNote: "公开页面显示 Email、Password、Forgot password、Sign in、Create account；未提交凭据。",
    secondaryActionLabel: "账户表单仅本地演示",
  },
};

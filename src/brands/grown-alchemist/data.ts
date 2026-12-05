import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const uiInk = { id: "ink", name: "Ink", material: "Computed UI value · not a product colourway", hex: "#000000" };
const uiSand = { id: "sand", name: "Packaging sand", material: "Product reference · not a measured token", hex: "#C8A77E" };

export const grownAlchemistData: BrandFunnelData = {
  brandName: "Grown Alchemist",
  announcement: "United States · Gentle Gel Cleanser 200ml · USD 38.00 · 2026-12-05",
  navItems: ["New", "Best Sellers", "Skincare", "Bodycare", "Haircare"],
  currencySymbol: "$",
  menuGroups: [
    { title: "固定样本", items: ["Gentle Gel Facial Cleanser", "200ml · USD 38", "50ml alternative"] },
    { title: "购买方式", items: ["One time purchase · $38", "Subscribe & Save 15% · $32.30", "USD market snapshot"] },
    { title: "服务边界", items: ["Free delivery over $75", "Returns policy entry", "No real checkout tested"] },
  ],
  plp: {
    breadcrumb: "Shop / Skincare",
    searchLabel: "筛选护肤",
    searchPlaceholder: "搜索洁面或规格...",
    filters: [
      { id: "category", title: "Category", content: "Skincare；不把套装、身体护理或护发价格混入本次洁面比较。" },
      { id: "format", title: "Size", content: "200ml 当前选中；50ml 为另一规格，价格未进入本次主对比。" },
    ],
    collectionTitle: "Skincare · 27 products seen",
    swatchLabel: "Size",
  },
  products: [
    { id: "gentle-gel-200", name: "Gentle Gel Facial Cleanser · 200ml", price: "$38.00", unitPrice: 38, tag: "200ml · one time", leadTime: "Subscribe price $32.30", swatches: [uiInk, uiSand] },
  ],
  pdpSpecs: {
    title: "Gentle Gel Facial Cleanser · 200ml",
    badgePrimary: "USD 38.00",
    badgeSecondary: "200ml · Subscribe $32.30",
    variants: [{ id: "200ml", label: "200ml · 200ML", unitPrice: 38 }, { id: "50ml", label: "50ml · alternate size", unitPrice: 0 }],
    defaultVariantId: "200ml",
    defaultSwatchId: "ink",
    variantLabel: "Size",
    swatchLabel: "UI reference",
    secondaryCtaLabel: "核对规格与购买方式",
    installmentText: "Pay in three · terms not verified in checkout",
    showInstallment: true,
    craftTitle: "页面自述与使用边界",
    swatches: [uiInk, uiSand],
    craftCopy: "页面称可移除 makeup、SPF、daily build-up，并以 rose、aloe vera、willow bark 和 94% natural 描述配方。以上是品牌自述，未做皮肤或临床测试。",
    deliveryCopy: "首页与 PDP 写 Free Delivery over $75；退回入口存在，但本次没有展开并核验完整退货资格、费用、地区或排除项。",
  },
  cart: {
    itemName: "Your cart is empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 75,
    thresholdCopy: "空车抽屉显示 total USD 0、tax/shipping and promo code at checkout；未验证最终费用。",
    supportBtnLabel: "Continue shopping",
    showProgress: false,
    notice: "Checkout 按钮呈不可用；没有创建真实订单。",
    includedTitle: "空车可见事实",
    includedItems: ["Your cart is empty", "TOTAL USD 0", "Promo code at checkout"],
  },
  checkout: { postalHelperText: "空车 checkout 回到首页；没有真实地址、运费或支付表单。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Shopify account host",
    itemTitle: "Grown Alchemist account",
    orderNote: "account/login 跳转到 shopify.com，未通过本次 hostname 白名单；表单未采集。",
    secondaryActionLabel: "账户表单未采集",
  },
};

import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const blue = { id: "skin-blue", name: "Brand Blue", material: "Computed UI value · not a product colourway", hex: "#5D94D6" };
const slate = { id: "slate", name: "Slate", material: "Computed UI value · not a product colourway", hex: "#5B6670" };

export const dermalogicaData: BrandFunnelData = {
  brandName: "Dermalogica",
  announcement: "United States · Special Cleansing Gel 8.4 oz / 250mL · USD 49.00",
  navItems: ["Shop", "Discover", "Holiday Collection", "Clear Start", "About"],
  currencySymbol: "$",
  menuGroups: [
    { title: "固定样本", items: ["Special Cleansing Gel", "8.4 oz / 250mL", "USD 49.00"] },
    { title: "规格", items: ["1.7 oz", "8.4 oz · Best Seller", "16.9 oz / Refill"] },
    { title: "服务边界", items: ["Complimentary shipping banner", "Free 30-day returns on PDP", "Policy terms and exclusions not fully collected"] },
  ],
  plp: {
    breadcrumb: "Home / Cleansers",
    searchLabel: "筛选洁面",
    searchPlaceholder: "搜索肤质或产品...",
    filters: [
      { id: "concern", title: "Skin concern", content: "Cleansers 分类含价格、肤质与 franchise 筛选；不把全站最高价当样本价格。" },
      { id: "size", title: "Size", content: "8.4 oz 为当前选中 Best Seller；1.7 oz、16.9 oz 与 refill 单列。" },
    ],
    collectionTitle: "Cleansers",
    swatchLabel: "Size",
  },
  products: [
    { id: "special-cleansing-gel", name: "special cleansing gel · 8.4 oz", price: "$49.00", unitPrice: 49, tag: "8.4 oz / 250mL · one-time", leadTime: "Subscribe same $49 + gift / free shipping", swatches: [blue, slate] },
  ],
  pdpSpecs: {
    title: "special cleansing gel",
    badgePrimary: "USD 49.00",
    badgeSecondary: "8.4 oz / 250mL · Subscribe $49.00",
    variants: [{ id: "8-4oz", label: "8.4 oz / 250mL · Best Seller", unitPrice: 49 }, { id: "1-7oz", label: "1.7 oz", unitPrice: 0 }, { id: "16-9oz", label: "16.9 oz", unitPrice: 0 }],
    defaultVariantId: "8-4oz",
    defaultSwatchId: "skin-blue",
    variantLabel: "Select size",
    swatchLabel: "UI reference",
    secondaryCtaLabel: "核对尺寸与订阅权益",
    installmentText: "4 payments of $12.25 with Klarna or Afterpay · provider terms not tested",
    showInstallment: true,
    craftTitle: "配方与使用定位",
    swatches: [blue, slate],
    craftCopy: "页面描述 soap-free foaming gel，含 Quillaja Saponaria、Balm Mint 与 Lavender extracts，面向 normal、combination 和 oily skin。以上为品牌自述，未做临床或适用性验证。",
    deliveryCopy: "顶部写 complimentary shipping on all orders, no minimum or code needed；PDP 可见 free 30-day returns。完整地区、费用、排除项与订阅条款未在结账验证。",
  },
  cart: {
    itemName: "Your cart is empty",
    itemVariant: "未添加商品",
    unitPrice: 0,
    freeThreshold: 0,
    thresholdCopy: "空车页面只证明购物车为空；免运横幅不替代最终结账规则。",
    supportBtnLabel: "Start shopping",
    showProgress: false,
    notice: "没有真实加购、地址、运费或支付验证。",
    includedTitle: "空车可见事实",
    includedItems: ["Your cart is empty", "Best sellers", "Account / returns / shipping entries"],
  },
  checkout: { postalHelperText: "空车 checkout 回首页；无真实地址、配送或支付表单。" },
  account: {
    orderNumber: "无订单",
    orderStatus: "Email + password sign in",
    itemTitle: "Dermalogica Rewards",
    orderNote: "公开账户页有 Email、Password、Forgot password、Sign in 与 Create account；未提交凭据。",
    secondaryActionLabel: "账户表单仅本地演示",
  },
};

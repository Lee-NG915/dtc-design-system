import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [{ id: "solid-white", name: "Solid White", material: "100% long-staple cotton percale", hex: "#FFFFFF" }];

export const brooklinenData: BrandFunnelData = {
  brandName: "Brooklinen",
  announcement: "25% OFF SITEWIDE · HOLIDAY25 · 2026-12-04 US 采样",
  navItems: ["Gift Guide", "Sheets", "Bed", "Bath & Robes", "Bundle Savings"],
  menuGroups: [
    { title: "Percale 选购", items: ["Classic Core · Queen", "1 Flat + 1 Fitted + 2 Pillowcases", "270 Thread Count"] },
    { title: "买前核对", items: ["Queen Fitted 60\" × 80\" × 16\"", "Flat Sheet 92\" × 104\"", "Pillowcases 20\" × 27\""] },
    { title: "售后", items: ["365-day returns · most items", "$9.95 return fee", "OEKO-TEX® STANDARD 100"] },
  ],
  plp: {
    breadcrumb: "Home / All Sheets / Classic Percale", searchLabel: "查找床品", searchPlaceholder: "搜索 Percale...",
    filters: [
      { id: "set", title: "套装内容", content: "本次仅比较 Queen 四件套：1 Flat Sheet、1 Fitted Sheet、2 Pillowcases。" },
      { id: "material", title: "面料与触感文案", content: "100% long-staple cotton · 270 TC；cool / crisp / breathable 是官网表达，不是本次实物测试。" },
      { id: "size", title: "尺寸", content: "Queen fitted 60\" × 80\" × 16\"；建议适配 12\"–16\" 床垫。" },
    ],
    collectionTitle: "Classic Percale Sheets", swatchLabel: "颜色（白色样本）",
  },
  products: [{ id: "classic-core-queen", name: "Classic Percale Core · Queen", price: "$199 → $149.25", unitPrice: 149.25, tag: "100% cotton percale · 270 TC", leadTime: "Solid White · available in public JSON", swatches: colors }],
  pdpSpecs: {
    title: "Classic Percale Core Sheet Set", badgePrimary: "$199 → $149.25 · 25% off · US sample", badgeSecondary: "Solid White / Queen",
    variants: [{ id: "queen-solid-white", label: "Queen · Solid White", unitPrice: 149.25 }], defaultVariantId: "queen-solid-white", defaultSwatchId: "solid-white",
    variantLabel: "精确尺寸与颜色", swatchLabel: "Color", secondaryCtaLabel: "查看 Queen 尺寸与护理", showInstallment: false,
    installmentText: "采样促销价 $149.25；标价 $199。价格只对应 Queen / Solid White。",
    swatches: colors, craftTitle: "材质、尺寸与护理",
    craftCopy: "100% long-staple cotton，270 thread count，印度制造。Queen fitted 60\" × 80\" × 16\"，flat 92\" × 104\"，枕套 20\" × 27\"。冷水同色机洗、低温烘干并及时取出。",
    deliveryCopy: "官网写明 most products 365 天退货，退货费 $9.95 从退款扣除；不要改称无条件免费试用。",
  },
  cart: {
    itemName: "Classic Percale Core Sheet Set", itemVariant: "Solid White · Queen · 4 pieces", unitPrice: 149.25,
    freeThreshold: 100, thresholdCopy: "美国本土 contiguous US 订单满 $100 免 ground shipping；以当前条款为准。",
    supportBtnLabel: "365 天退货与 $9.95 费用", showProgress: false,
    notice: "抽象演示，不是真实购物车；未加购、未提交订单或个人资料。", includedTitle: "Queen 四件套", includedItems: ["1 Flat Sheet · 92\" × 104\"", "1 Fitted Sheet · 60\" × 80\" × 16\"", "2 Pillowcases · 20\" × 27\""],
  },
  checkout: { postalHelperText: "仅演示地区校验；真实 /checkout 空车直访返回首页，未进入支付。" },
  account: { orderNumber: "示例订单 · 非真实物流", orderStatus: "公开邮箱登录入口抽象", itemTitle: "Classic Percale Core · Queen", orderNote: "只观察公开 Sign in 页面；未提交邮箱、账号或验证码。", secondaryActionLabel: "查看退货与护理" },
};

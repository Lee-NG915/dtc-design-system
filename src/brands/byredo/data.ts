import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const mojaveSize = [
  { id: "edp-50", name: "50 ml", material: "Eau de parfum · US$235", hex: "#F5F5F5" },
];
const absoluSize = [
  { id: "absolu-50", name: "50 ml", material: "Absolu de parfum · 不同浓度", hex: "#E5E5E5" },
];

export const byredoData: BrandFunnelData = {
  brandName: "Byredo",
  announcement: "美国站样本 · Standard shipping is free on all US orders · 2026-12-04",
  currencySymbol: "US$",
  navItems: ["Perfume", "Home Fragrance", "Body Care", "Gifting"],
  menuGroups: [
    { title: "香水浓度", items: ["Eau de parfum", "Absolu de parfum", "Perfume extracts"] },
    { title: "买前核对", items: ["容量与当前规格价格", "Try it first · 2ml sample", "成分与官方描述"] },
    { title: "服务条件", items: ["美国标准配送", "30 天退货限制", "密封与定制例外"] },
  ],
  plp: {
    breadcrumb: "Home / Perfume / Mojave Ghost",
    searchLabel: "查找香水",
    searchPlaceholder: "搜索 Mojave Ghost...",
    filters: [
      { id: "concentration", title: "浓度不可混价", content: "Mojave Ghost EDP 50ml 为 US$235；Absolu de Parfum 50ml 为 US$290，是不同产品。" },
      { id: "size", title: "容量与价格", content: "主对照只记录当前 PDP 选中的 50ml / US$235；其他容量未逐点核价。" },
    ],
    collectionTitle: "Mojave Ghost",
    swatchLabel: "当前规格",
  },
  products: [
    { id: "mojave-edp", name: "Mojave Ghost · Eau de parfum", price: "US$235", unitPrice: 235, tag: "EDP · 50ml", leadTime: "页面可加购快照 · 非库存保证", swatches: mojaveSize },
    { id: "mojave-absolu", name: "Mojave Ghost · Absolu de parfum", price: "US$290", unitPrice: 290, tag: "Absolu · 50ml", leadTime: "不同浓度 · 不与 EDP 混作同 SKU", swatches: absoluSize },
  ],
  pdpSpecs: {
    title: "Mojave Ghost",
    badgePrimary: "Eau de Parfum · US$235",
    badgeSecondary: "50 ml · 2026-12-04 US",
    variants: [{ id: "50ml", label: "50 ml · US$235", unitPrice: 235 }],
    defaultVariantId: "50ml",
    defaultSwatchId: "edp-50",
    variantLabel: "已核验容量",
    swatchLabel: "规格",
    secondaryCtaLabel: "Try it first · 2ml sample",
    showInstallment: false,
    craftTitle: "官方描述，不是实物测评",
    swatches: mojaveSize,
    craftCopy: "官网列出 Woody、Genderless、Medium Intensity 与 83.4% natural，并给出香调信息；本组件只复现信息层级，不验证气味、留香或偏好。",
    deliveryCopy: "美国标准配送免费，其他方式在结账计费；退货期限为送达后 30 天，但要求未使用、原包装，并有密封和定制例外。",
  },
  cart: {
    itemName: "Mojave Ghost · EDP",
    itemVariant: "50 ml · US$235 页面快照",
    unitPrice: 235,
    freeThreshold: 0,
    thresholdCopy: "美国标准配送条件以当前政策为准。",
    supportBtnLabel: "核对试用与退货",
    showProgress: false,
    notice: "抽象演示，不代表真实购物车；未加购、未提交订单或个人资料。",
    includedTitle: "买前确认",
    includedItems: ["正装随附 2ml sample 的页面文案", "30 天退货需未使用与原包装", "密封、定制及其他例外"],
  },
  checkout: { postalHelperText: "仅演示地区与输入状态，不连接真实运费、库存或支付。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "账户登录流程抽象",
    itemTitle: "Mojave Ghost · EDP · 50ml",
    orderNote: "未登录官网账户；这里只展示共享组件的品牌适配。",
    secondaryActionLabel: "查看退货条件",
  },
};

import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [
  { id: "oxford", name: "Oxford", material: "Coated nylon webbing", hex: "#B8D6FF" },
  { id: "cocoa", name: "Cocoa", material: "Coated nylon webbing", hex: "#975740" },
  { id: "black", name: "Black", material: "Coated nylon webbing", hex: "#000000" },
];

export const wildOneData: BrandFunnelData = {
  brandName: "Wild One",
  announcement: "HOLIDAY SALE · Oxford Standard $38.40 · 2026-12-04 US sample",
  navItems: ["New!", "Dog", "Cat", "Last Call", "About"],
  menuGroups: [
    { title: "牵引用品", items: ["Waterproof Dog Leash", "Hands-Free Rope Dog Leash", "Lightweight Dog Leash"] },
    { title: "买前核对", items: ["Small / Standard 尺码", "长短两种连接", "材质与清洁"] },
    { title: "订单支持", items: ["30 天退换", "$90 免运费门槛", "账户与订单查询"] },
  ],
  plp: {
    breadcrumb: "Home / Dog / Dog Leashes",
    searchLabel: "查找牵引绳",
    searchPlaceholder: "搜索 leash...",
    filters: [
      { id: "style", title: "结构", content: "Waterproof · Hands-Free Rope · Lightweight；套装不进入本次单品价格对照。" },
      { id: "size", title: "尺码与适配", content: "Small / Standard 需同时核对带宽、长短连接与官方体重建议；Oxford Small 本次为 OutOfStock。" },
    ],
    collectionTitle: "Dog Leashes",
    swatchLabel: "Color",
  },
  products: [
    { id: "waterproof-leash", name: "Waterproof Dog Leash", price: "$38.40 · Oxford", unitPrice: 38.4, tag: "20% Off · Oxford", leadTime: "Standard InStock · Small OutOfStock", swatches: colors },
    { id: "rope-leash", name: "Hands-Free Rope Dog Leash", price: "$38.40", unitPrice: 38.4, tag: "20% Off", leadTime: "Different rope construction · PLP context only", swatches: colors },
  ],
  pdpSpecs: {
    title: "Waterproof Dog Leash",
    badgePrimary: "$38.40 · 20% Off · dated sample",
    badgeSecondary: "Oxford · Standard · InStock",
    variants: [{ id: "standard", label: "Standard · 1.91 cm wide", unitPrice: 38.4 }],
    defaultVariantId: "standard",
    defaultSwatchId: "oxford",
    variantLabel: "Leash Size（本次仅演示有货 Standard）",
    swatchLabel: "Color",
    secondaryCtaLabel: "查看 Size Chart",
    installmentText: "0% interest · 2 payments of $19.20 with Shop Pay（Oxford / Standard 截图）",
    craftTitle: "长度、连接与清洁放在同一屏",
    swatches: colors,
    craftCopy: "Standard 常规连接 1.68m、短连接 0.991m，自重 0.5lb；Flex-poly 涂层尼龙带、锌合金双头钩与涂层碳钢 D 环。温和肥皂与温水手洗，毛巾擦干或自然晾干。Oxford Small 本次 OutOfStock，不把它演示为可购买。",
    deliveryCopy: "30 天内可退换未使用商品；仅可室内试穿。40%+ 折扣和个性化商品 final sale；未购买 Shipping Protection 时退货标签费用从退款扣除。FAQ 提供 1 年制造商缺陷保修，宠物损坏排除。",
  },
  cart: {
    itemName: "Waterproof Dog Leash",
    itemVariant: "Oxford · Standard",
    unitPrice: 38.4,
    freeThreshold: 90,
    thresholdCopy: "美国订单满 $90 免标准运费；本组件不计算真实运费。",
    supportBtnLabel: "查看 30 天退换条件",
    showProgress: true,
    notice: "抽象演示，未向官网添加商品，也未提交订单或运输保障选项。",
    includedTitle: "当前变体核对",
    includedItems: ["Oxford / Standard · InStock", "$48 → $38.40 · 2026-12-04", "温和肥皂水擦拭", "30 天未使用退换"],
  },
  checkout: { postalHelperText: "仅演示地区与运费校验，不连接真实支付或运输保障。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "品牌账户子域邮箱登录流程抽象",
    itemTitle: "Waterproof Dog Leash · Oxford / Standard",
    orderNote: "仅观察公开登录入口，未提交邮箱、验证码或个人资料。",
    secondaryActionLabel: "查看退换与运输政策",
  },
};

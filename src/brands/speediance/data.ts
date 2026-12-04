import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const gymBlack = { id: "black", name: "Shadow Black", material: "Gym Monster 本次实测外观", hex: "#0E0F12" };

export const speedianceData: BrandFunnelData = {
  brandName: "Speediance",
  announcement: "60-Day Price Guarantee · Free Shipping · 30-Day Home Trial",
  navItems: ["Store", "Products", "Accessories", "User Scenarios", "Support"],
  currencySymbol: "$",
  defaultTransparentHeader: false,
  menuGroups: [
    { title: "智能训练设备", items: ["Gym Monster 3", "Gym Monster Ultra", "Gym Nano / VeloNix"] },
    { title: "配置与服务", items: ["Core / Studio / Station", "Speediance Care", "Complimentary Gifts"] },
    { title: "交付与试用", items: ["Threshold Delivery", "30 天与 RMA", "原包装和完整附件"] },
  ],
  plp: {
    breadcrumb: "Home / Store",
    searchLabel: "筛选设备",
    searchPlaceholder: "搜索 Gym Monster / Nano...",
    filters: [
      { id: "model", title: "设备型号", content: "Gym Monster 3 · Ultra · Gym Nano · VeloNix" },
      { id: "package", title: "套餐与服务", content: "Core · Studio · Station · Care · Complimentary Gifts" },
    ],
    collectionTitle: "Smart Home Gym",
    swatchLabel: "外观",
  },
  products: [
    { id: "gm3-core", name: "Gym Monster 3 · Core", price: "$3,489", unitPrice: 3489, tag: "$610 Off", leadTime: "No drilling · 220 lbs", swatches: [gymBlack] },
    { id: "gm3-studio", name: "Gym Monster 3 · Studio", price: "$3,739", unitPrice: 3739, tag: "New", leadTime: "套餐内容见 PDP", swatches: [gymBlack] },
    { id: "gm3-station", name: "Gym Monster 3 · Station", price: "$4,079", unitPrice: 4079, tag: "Most Popular", leadTime: "套餐内容见 PDP", swatches: [gymBlack] },
  ],
  pdpSpecs: {
    title: "Speediance Gym Monster 3",
    badgePrimary: "$610 Off · Core",
    badgeSecondary: "30-Day Home Trial",
    variants: [
      { id: "core", label: "Core · 220 lbs", unitPrice: 3489 },
      { id: "studio", label: "Studio", unitPrice: 3739 },
      { id: "station", label: "Station", unitPrice: 4079 },
    ],
    defaultVariantId: "core",
    variantLabel: "套餐",
    swatchLabel: "外观",
    secondaryCtaLabel: "Compare Packages",
    installmentText: "Starting at $131/mo or 0% APR with Affirm",
    craftTitle: "设备与训练能力",
    swatches: [gymBlack],
    craftCopy: "All-in-One 训练、免打孔、可折叠、1lb 精度调节；GM3 最高 220lb，GM3S 最高 260lb。Care 是独立服务选项，不混入套餐价格。",
    deliveryCopy: "免专业安装；大件标准免运费仅为 Threshold Delivery，不含入户、上楼、拆包或包装移除。退货需 30 天内申请、RMA 与原包装。",
  },
  cart: {
    itemName: "Speediance Gym Monster 3",
    itemVariant: "Gym Monster 3 · Core",
    unitPrice: 3489,
    freeThreshold: 0,
    thresholdCopy: "",
    supportBtnLabel: "客户支持",
    showProgress: false,
    notice: "主商品固定在前 · 30-Day Home Trial · Care 不混入当前套餐",
    includedTitle: "Included gifts · $229.98 savings",
    includedItems: ["Smart Scale", "Exercise Belt", "Skiing Handles"],
  },
  checkout: { postalHelperText: "地址用于确认大件配送范围与附加服务；示例表单，不提交。" },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "30 天试用 · 退货需 RMA",
    itemTitle: "Gym Monster 3 · Core",
    orderNote: "基于公开页面 Tokens 的抽象演示；真实账户入口本轮遇到连接验证，未绕过。",
    secondaryActionLabel: "查看配送范围",
  },
};

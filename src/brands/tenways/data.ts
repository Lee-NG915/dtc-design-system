import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const skyBlue = { id: "sky-blue", name: "Sky Blue", material: "CGO600 Pro 本次实测色", hex: "#8AAEBD" };

export const tenwaysData: BrandFunnelData = {
  brandName: "TENWAYS",
  announcement: "Free Shipping • 14-Day Test Ride • 2-Year Warranty",
  navItems: ["E-Bikes", "Accessories", "Reviews", "Support", "Find a Store", "Leasing"],
  currencySymbol: "$",
  menuGroups: [
    { title: "车型与场景", items: ["CGO600 Pro", "CGO800S", "WAYFARER"] },
    { title: "对比与试骑", items: ["Compare E-Bikes", "Find a Store", "Test Ride 标记"] },
    { title: "购买支持", items: ["Shipping Policy", "Return Policy", "Warranty Policy"] },
  ],
  plp: {
    breadcrumb: "Home / E-Bikes",
    searchLabel: "筛选车型",
    searchPlaceholder: "搜索 CGO / WAYFARER...",
    filters: [
      { id: "usage", title: "使用场景", content: "城市通勤 · 混合骑行 · 长续航与载物" },
      { id: "spec", title: "核心规格", content: "重量 · 续航 · 电机 · 传感器 · 传动系统" },
    ],
    collectionTitle: "E-Bikes",
    swatchLabel: "颜色",
  },
  products: [
    { id: "cgo600-pro", name: "CGO600 Pro", price: "$1,599", unitPrice: 1599, tag: "$300 Off", leadTime: "Ships in 3–5 business days", swatches: [skyBlue] },
    { id: "cgo800s", name: "CGO800S", price: "$1,899", unitPrice: 1899, tag: "$600 Off", leadTime: "Up to 53 miles", swatches: [{ id: "plp-color", name: "PLP 展示色", material: "抽象示例", hex: "#2E3C45" }] },
    { id: "wayfarer", name: "WAYFARER", price: "$1,699", unitPrice: 1699, tag: "$500 Off", leadTime: "Up to 85 miles", swatches: [{ id: "plp-color", name: "PLP 展示色", material: "抽象示例", hex: "#365C91" }] },
  ],
  pdpSpecs: {
    title: "CGO600 Pro",
    badgePrimary: "$300 Off",
    badgeSecondary: "14-Day Trial",
    variants: [{ id: "chain-m", label: "8-Speed · Chain / M", unitPrice: 1599 }],
    defaultVariantId: "chain-m",
    variantLabel: "车型与尺寸",
    swatchLabel: "颜色",
    secondaryCtaLabel: "查找门店 / 预约试骑",
    installmentText: "Starting at $97/mo or 0% APR with Affirm",
    craftTitle: "核心规格",
    swatches: [skyBlue],
    craftCopy: "37 lbs · Up to 53 miles · Rear Hub Motor · Magnetic Torque Sensor · Portable Battery · Shimano 8-Speed Chain Drive。",
    deliveryCopy: "Ships in 3–5 business days from the United States。14 天试用需结合原包装、回程运费与补货费政策阅读。",
  },
  cart: {
    itemName: "TENWAYS CGO600 Pro",
    itemVariant: "8-Speed - Chain / Sky Blue / M",
    unitPrice: 1599,
    freeThreshold: 0,
    thresholdCopy: "",
    supportBtnLabel: "客户支持",
    showProgress: false,
    notice: "主商品固定在前 · Free shipping · Discount codes at checkout",
    includedTitle: "Included with your bike · $228 total savings",
    includedItems: ["Key Chain", "Dupont Paper Tote Bag", "TENWAYS Avocado Gift Box", "CGO600 Pro Mudguards", "CGO600 Pro Kickstand"],
  },
  checkout: {
    postalHelperText: "输入地址后展开配送方式；3–5 个工作日是 PDP 的发货表述，不是必达承诺。",
  },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "Ships in 3–5 business days",
    itemTitle: "CGO600 Pro · Sky Blue / M",
    orderNote: "基于公开页面 Tokens 的抽象演示，不代表真实订单或履约状态。",
    secondaryActionLabel: "查找门店",
  },
};

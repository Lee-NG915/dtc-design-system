import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const headphoneSwatches = [
  { id: "white", name: "White", material: "透明玻璃视窗 + 银灰铝材", hex: "#E6E6E6" },
  { id: "black", name: "Black", material: "透明玻璃视窗 + 曜石黑铝材", hex: "#181818" },
];

export const nothingData: BrandFunnelData = {
  brandName: "NOTHING (R)",
  announcement: "FREE SHIPPING ON ORDERS OVER $50 · UNIDAYS 学生优惠",
  navItems: ["Audio", "Phone", "Watch", "CMF", "Community", "Support"],
  currencySymbol: "$",
  defaultTransparentHeader: false,
  menuGroups: [
    { title: "音频产品", items: ["Headphone (1) Pro", "Headphone (1)", "Ear (open) / Ear"] },
    { title: "硬件声学", items: ["三单体驱动架构", "Metropolis Studios 联合调音", "Nothing X App EQ"] },
    { title: "购买与支持", items: ["UNIDAYS 学生优惠", "满 $50 免邮", "订单查询与质保"] },
  ],
  plp: {
    breadcrumb: "Home / Audio / Headphones",
    searchLabel: "筛选耳机",
    searchPlaceholder: "搜索 Headphone (1) Pro...",
    filters: [
      { id: "form", title: "形态与佩戴", content: "头戴式主动降噪 · 开放式 · 入耳式" },
      { id: "tuning", title: "声学特性", content: "三单体驱动 · 46dB 降噪 · Hi-Res 24bit/192kHz" },
    ],
    collectionTitle: "HEADPHONES",
    swatchLabel: "配色",
  },
  products: [
    {
      id: "headphone-1-pro",
      name: "HEADPHONE (1) PRO",
      price: "$399",
      unitPrice: 399,
      tag: "Tri-Driver · 46dB ANC",
      leadTime: "Free shipping over $50",
      swatches: headphoneSwatches,
    },
    {
      id: "headphone-1",
      name: "HEADPHONE (1)",
      price: "$299",
      unitPrice: 299,
      tag: "Transparent Design",
      leadTime: "In stock · Ships in 1–2 days",
      swatches: headphoneSwatches,
    },
  ],
  pdpSpecs: {
    title: "HEADPHONE (1) PRO",
    badgePrimary: "Tri-Driver Studio",
    badgeSecondary: "46dB ANC · 10 Mics",
    variants: [
      { id: "standard", label: "标准版 · 含硬壳收纳盒", unitPrice: 399 },
      { id: "bundle", label: "套装版 · 含 USB-C 无损线", unitPrice: 429 },
    ],
    defaultVariantId: "standard",
    variantLabel: "版本",
    swatchLabel: "配色",
    secondaryCtaLabel: "查看完整规格",
    showInstallment: false,
    craftTitle: "声学结构与工业设计",
    swatches: headphoneSwatches,
    craftCopy: "40mm 低音动圈 + 精准人声动圈 + XMEMS 高音三单体架构，Metropolis Studios 联合调音；单块铝材切削 + 9H 抗刮透明玻璃视窗 + 实体滚轮与拨杆操控。",
    deliveryCopy: "支持 iOS + Android 与 Bluetooth 6.1，IP52 防尘防水；满 $50 免标准运费，支持 UNIDAYS 学生优惠。",
  },
  cart: {
    itemName: "Headphone (1) Pro",
    itemVariant: "White · 标准版",
    unitPrice: 399,
    freeThreshold: 50,
    thresholdCopy: "已达 $50 免邮门槛，免费标准配送已生效。",
    supportBtnLabel: "联系支持",
    showProgress: true,
    notice: "USB-C 无损音频最高支持 24bit / 192kHz · 支持 30 天退换政策",
  },
  checkout: {
    postalHelperText: "用于校验美国站免邮资格与预计送达天数（示例表单，非真实结账）。",
  },
  account: {
    orderNumber: "示例订单 · 非真实物流",
    orderStatus: "独立账户域 account.nothing.tech 演示",
    itemTitle: "Headphone (1) Pro · White",
    orderNote: "基于公开页面 Tokens 的抽象演示，不代表真实订单或会员状态。",
    secondaryActionLabel: "管理 Nothing X 设备",
  },
};

import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const colors = [{ id: "white", name: "White", material: "100% long-staple Egyptian cotton percale", hex: "#F3F3F3" }];

export const parachuteData: BrandFunnelData = {
  brandName: "Parachute",
  announcement: "FREE SHIPPING ON EVERY ORDER · 60 DAYS RETURN · US 采样",
  navItems: ["Best Sellers", "New", "Bedding", "Pillows & Duvets", "Mattress", "Bath & Robes", "Decor"],
  menuGroups: [
    { title: "Percale 选购", items: ["White / Queen / Back Envelope", "1 Fitted + 1 Top + 1 Pillowcase Set", "Made in Portugal"] },
    { title: "尺寸与枕套", items: ["Queen Fitted 60\" × 80\" × 16\"", "Standard Pillowcases 20\" × 26.5\"", "Back / Side Envelope 可选"] },
    { title: "售后", items: ["60-day returns · most items", "$8 mail-in / Happy Returns fee", "Store / store-credit return free"] },
  ],
  plp: {
    breadcrumb: "Home / Bedding / Percale", searchLabel: "查找床品", searchPlaceholder: "搜索 Percale...",
    filters: [
      { id: "set", title: "套装内容", content: "当前 Queen 样本含 1 fitted、1 top sheet、1 pillowcase set；不是无顶单款。" },
      { id: "material", title: "面料与触感文案", content: "100% long-staple Egyptian cotton；crisp / smooth / breathable 是官网表达，不是本次实物测试。" },
      { id: "style", title: "枕套封口与库存", content: "Queen Back Envelope 与 Side Envelope 可售；Side Open Queen 在本次商品 JSON 中为 OutOfStock。" },
    ],
    collectionTitle: "Percale Bedding", swatchLabel: "颜色（White 样本）",
  },
  products: [{ id: "percale-queen", name: "Percale Sheet Set · Queen", price: "$269", unitPrice: 269, tag: "Egyptian cotton percale", leadTime: "White · Back Envelope · InStock", swatches: colors }],
  pdpSpecs: {
    title: "Percale Sheet Set", badgePrimary: "$269 · 2026-12-04 US sample", badgeSecondary: "White / Queen",
    variants: [
      { id: "back-envelope", label: "Back Envelope · InStock", unitPrice: 269 },
      { id: "side-envelope", label: "Side Envelope · InStock", unitPrice: 269 },
    ],
    defaultVariantId: "back-envelope", defaultSwatchId: "white", variantLabel: "Queen 枕套封口", swatchLabel: "Color",
    secondaryCtaLabel: "查看尺寸、护理与退货", showInstallment: false,
    installmentText: "Queen / Back Envelope $269；Full 默认 $259 不得混入。Side Open Queen 缺货。",
    swatches: colors, craftTitle: "材质、尺寸与护理",
    craftCopy: "100% long-staple Egyptian cotton，葡萄牙制造。Queen fitted 60\" × 80\" × 16\"，Standard 枕套 20\" × 26.5\"。本次 Size Guide 未列 top sheet 尺寸。冷水温和洗涤剂机洗、低温烘干。",
    deliveryCopy: "most items 收货后 60 天内可退；邮寄和 Happy Returns Bar 收费 $8，门店或 store credit 可免费。Final sale 与床垫条款不能套到床单。",
  },
  cart: {
    itemName: "Percale Sheet Set", itemVariant: "White · Queen · Back Envelope", unitPrice: 269,
    freeThreshold: 0, thresholdCopy: "美国站公开信息为每单免运费；具体时效和加速费用以当前政策为准。", supportBtnLabel: "60 天退货与 $8 费用", showProgress: false,
    notice: "抽象演示，不是真实购物车；未加购、未提交订单或个人资料。", includedTitle: "Queen 套装", includedItems: ["1 Fitted Sheet · 60\" × 80\" × 16\"", "1 Top Sheet · 本次尺寸表未列", "1 Pillowcase Set · 20\" × 26.5\""],
  },
  checkout: { postalHelperText: "仅演示地区校验；真实 /checkout 空车直访返回首页，未进入支付。" },
  account: { orderNumber: "示例订单 · 非真实物流", orderStatus: "公开邮箱登录入口抽象", itemTitle: "Percale Sheet Set · Queen", orderNote: "只观察公开 Sign in 页面；未提交邮箱、账号或验证码。", secondaryActionLabel: "查看退货与护理" },
};

import "./brand.css";
import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const perceyColors = [
  { id: "striped-sassafras", name: "Striped Sassafras", material: "Schematic swatch · not colorimetric", hex: "#79564C" },
  { id: "jet-black-matte", name: "Jet Black Matte", material: "Schematic swatch · not colorimetric", hex: "#252525" },
  { id: "rye-tortoise", name: "Rye Tortoise", material: "Schematic swatch · not colorimetric", hex: "#6B4938" },
];

export const warbyParkerData: BrandFunnelData = {
  brandName: "Warby Parker",
  announcement: "20% OFF 2+ PRESCRIPTION PAIRS · RESTRICTIONS APPLY · OFFICIAL INDEX SNAPSHOT",
  navItems: ["Eyeglasses", "Sunglasses", "Contacts", "Lens guide", "Virtual Try-On"],
  currencySymbol: "$",
  menuGroups: [
    { title: "当前对照", items: ["Percey Striped Sassafras · from $95", "Medium · 48–20–140", "Frame width 132mm"] },
    { title: "适配工具", items: ["Width guide", "App Virtual Try-On", "Personalized fit recommendations"] },
    { title: "核对边界", items: ["Lens type and material", "30-day returns / exchanges", "Six-month scratched Rx lens statement"] },
  ],
  plp: {
    breadcrumb: "Home / Eyeglasses / Percey",
    searchLabel: "查找镜框",
    searchPlaceholder: "搜索 Percey...",
    filters: [
      { id: "width", title: "宽度与毫米尺寸", content: "Percey Striped Sassafras 官方索引：48mm lens、20mm bridge、140mm temple、132mm frame、Medium。" },
      { id: "evidence", title: "证据等级", content: "本地官网当前为维护/403；此故事使用官方索引与公开静态 Token，不模拟真实库存。" },
    ],
    collectionTitle: "Percey · official-index sample",
    swatchLabel: "Color · schematic",
  },
  products: [
    { id: "percey", name: "Percey", price: "From $95", unitPrice: 95, tag: "Medium · 48–20–140", leadTime: "Live stock and delivery time unverified", swatches: perceyColors },
  ],
  pdpSpecs: {
    title: "Percey",
    badgePrimary: "From $95 · US · official index / 2026-12-04",
    badgeSecondary: "Striped Sassafras · Medium",
    variants: [
      { id: "single-vision", label: "Single-vision · live inclusion needs revalidation", unitPrice: 95 },
    ],
    defaultVariantId: "single-vision",
    defaultSwatchId: "striped-sassafras",
    variantLabel: "Lens context · abstract",
    swatchLabel: "Color · schematic",
    secondaryCtaLabel: "查看宽度指南与 App 试戴说明",
    showInstallment: false,
    craftTitle: "48–20–140 · 132mm frame · Medium",
    swatches: perceyColors,
    craftCopy: "官方索引支持当前成人 Percey Striped Sassafras 的 $95 起价与尺寸。公开静态 CSS 提供 --wp-* 色彩、间距、圆角及 ABC Social / Ivory LL 字族证据；它不是当前 PDP Computed CSS。色卡为示意，不是产品颜色测量。",
    deliveryCopy: "另一官方 Percey PDP 的品牌级索引文本列出 free shipping、30 天免费退换和处方镜片六个月刮花替换；这些不作为本 SKU 的实时库存、交付时效或完整镜框保修证明。上述项目仍需在官网恢复后复核。",
  },
  cart: {
    itemName: "Percey · abstract sample",
    itemVariant: "Striped Sassafras · Medium · from-price only",
    unitPrice: 95,
    freeThreshold: 95,
    thresholdCopy: "品牌级官方索引写 Free shipping；具体交付时效未验证",
    supportBtnLabel: "查看证据边界",
    showProgress: false,
    notice: "Warby Parker 本地六页均为维护/403；此购物车是纯组件演示，不是真实加购。",
    includedTitle: "不得省略的复核",
    includedItems: ["当前库存与镜片包含范围", "处方提交方式", "配送时效与完整保修"],
  },
  checkout: { postalHelperText: "真实 Checkout 未到达；本故事仅验证组件字段，不连接支付或订单。" },
  account: {
    orderNumber: "无真实订单 · 未访问账户",
    orderStatus: "Live account blocked by maintenance shell",
    itemTitle: "Percey · Striped Sassafras",
    orderNote: "未输入账号、处方、视力或个人信息；官方索引中的 App 试戴说明未被当作浏览器实测。",
    secondaryActionLabel: "查看公开条款索引",
  },
};

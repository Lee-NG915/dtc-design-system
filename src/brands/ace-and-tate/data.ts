import "./brand.css";
import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

const judeColors = [
  { id: "americano", name: "Americano", material: "Acetate · schematic swatch", hex: "#85502F" },
  { id: "fleur-de-sel", name: "Fleur De Sel", material: "Acetate · schematic swatch", hex: "#E8E6DE" },
  { id: "oyster", name: "Oyster", material: "Acetate · schematic swatch", hex: "#D4CBBD" },
  { id: "jupiter", name: "Jupiter", material: "Acetate · schematic swatch", hex: "#A99BB5" },
];

export const aceAndTateData: BrandFunnelData = {
  brandName: "Ace & Tate",
  announcement: "FREE SHIPPING ON GLASSES · 30-DAY RETURNS · NL / EN SAMPLE",
  navItems: ["Glasses", "Sunglasses", "Contacts", "Accessories", "Services", "Eye care"],
  currencySymbol: "€",
  menuGroups: [
    { title: "光学镜框", items: ["Jude · from €145 incl. prescription", "Tori · from €145", "Full glasses collection"] },
    { title: "适配与眼睛护理", items: ["Glasses size guide", "Free eye test", "PD measurement after online order"] },
    { title: "买前核对", items: ["Lens type and upgrades", "Shipping & returns", "Two-year guarantee statement"] },
  ],
  plp: {
    breadcrumb: "Home / Glasses / Full collection",
    searchLabel: "查找镜框",
    searchPlaceholder: "搜索 Jude...",
    filters: [
      { id: "fit", title: "尺寸与适配", content: "先读 lens / bridge / temple / frame width，再对照 Small / Medium / Large 指南。" },
      { id: "lens", title: "处方与镜片", content: "PDP 的 €145 起价含基础处方镜片；Relax、Multifocal 与镜片升级另列。" },
    ],
    collectionTitle: "Full glasses collection",
    swatchLabel: "Frame color",
  },
  products: [
    { id: "jude", name: "Jude", price: "From €145", unitPrice: 145, tag: "Round acetate", leadTime: "Single vision 4–10 business days · low Rx", swatches: judeColors },
  ],
  pdpSpecs: {
    title: "Jude",
    badgePrimary: "From €145 incl. prescription · NL / 2026-12-04",
    badgeSecondary: "Americano · Medium",
    variants: [
      { id: "single-vision", label: "Single vision glasses · Essential", unitPrice: 145 },
      { id: "relax", label: "Relax Lenses single vision", unitPrice: 205 },
      { id: "multifocal", label: "Multifocal glasses", unitPrice: 385 },
    ],
    defaultVariantId: "single-vision",
    defaultSwatchId: "americano",
    variantLabel: "Glasses type",
    swatchLabel: "Color",
    secondaryCtaLabel: "核对 49–20–150 与适配指南",
    installmentText: "Essential free · Premium +€70 · Supreme +€100 · Blue light +€30 · Light Responsive +€100",
    craftTitle: "49–20–150 · Medium · Acetate",
    swatches: judeColors,
    craftCopy: "官方当前 SKU jude-medium-americano：镜片宽 49mm、鼻梁 20mm、镜腿 150mm、镜框宽 136mm、铰链间距约 126mm。PDP 列出 super thin prescription lenses、anti-scratch coating、case 与 cleaning cloth。色卡仅为组件示意，不是色彩测量。",
    deliveryCopy: "荷兰英语站：非处方与低处方单光按官方表分别为不同周期；本次 Single vision 为 4–10 个工作日，高处方 Single vision 与 Multifocal 为 8–14 个工作日。30 天未损坏退货；荷兰免费退货。官方 FAQ 写所有购买两年保修；排除故意/疏忽、不当使用、正常磨损、未按护理指南清洁、遗失或被盗。非保修损坏的付费换框受门店、两年期限、同款与镜片适配限制。",
  },
  cart: {
    itemName: "Jude Americano",
    itemVariant: "Single vision · Essential · no upgrades",
    unitPrice: 145,
    freeThreshold: 45,
    thresholdCopy: "荷兰满 €45 免运费；本次样本 Shipping Free",
    supportBtnLabel: "查看处方与退货节点",
    showProgress: false,
    notice: "真实公开配置器加购样本：Total €145 incl. VAT；此为 Storybook 抽象，不连接订单。",
    includedTitle: "当前配置",
    includedItems: ["Single vision €145", "Essential free", "未选蓝光、感光或配件", "处方可在结账时或购买后补交"],
  },
  checkout: { postalHelperText: "真实 /checkout 直达为 404；购物车 Place order 未点击。本故事只演示字段，不提交订单。" },
  account: {
    orderNumber: "无真实订单 · 未提交处方",
    orderStatus: "Email login · /profile → /login",
    itemTitle: "Jude Americano · Single vision",
    orderNote: "公开账户页只观察邮箱登录/注册；未输入邮箱，未登录。",
    secondaryActionLabel: "查看配送与退货条件",
  },
};

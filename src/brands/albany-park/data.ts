import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

export const albanyParkData: BrandFunnelData = {
  brandName: "Albany Park",
  announcement: "购买任意沙发享免费白手套配送与 3 个定制抱枕 · 立即选购",
  navItems: ["Sofas & Sectionals", "Pillows", "Fabrics & Swatches", "Our Factory", "Sale"],
  defaultTransparentHeader: true,
  products: [
    {
      id: "kova-box",
      name: 'Kova 86" Box Sofa',
      price: "$1,885",
      unitPrice: 1885,
      tag: "最高 7 折",
      leadTime: "7 天出厂",
      swatches: [
        { id: "oat", name: "Oatmeal 燕麦白", material: "Performance Weave", hex: "#EFECE4" },
        { id: "rust", name: "Rust 铁锈红", material: "Performance Velvet", hex: "#8E4B32" },
        { id: "olive", name: "Olive 橄榄绿", material: "Performance Velvet", hex: "#5A6248" },
      ],
    },
    {
      id: "kova-pit",
      name: "Kova Modular Pit Sectional",
      price: "$3,495",
      unitPrice: 3495,
      tag: "热销爆款",
      leadTime: "公寓盒装配送",
      swatches: [
        { id: "cream", name: "Cream 奶油白", material: "Bouclé 圈圈绒", hex: "#F4F3EE" },
        { id: "charcoal", name: "Charcoal 深炭灰", material: "Performance Weave", hex: "#413E3A" },
      ],
    },
  ],
  pdpSpecs: {
    title: 'Kova 86" Modular Box Sofa',
    badgePrimary: "最高 7 折",
    badgeSecondary: "7 天极速出厂",
    basePrices: { '80"': 1685, '90"': 1885, '100"': 2195 },
    swatches: [
      { id: "oat", name: "Oatmeal 燕麦白", material: "Performance Weave", hex: "#EFECE4" },
      { id: "rust", name: "Rust 铁锈红", material: "Performance Velvet", hex: "#8E4B32" },
      { id: "olive", name: "Olive 橄榄绿", material: "Performance Velvet", hex: "#5A6248" },
      { id: "charcoal", name: "Charcoal 深炭灰", material: "Performance Weave", hex: "#413E3A" },
    ],
    craftCopy:
      "由品牌位于墨西哥 Baja California 的自有工厂制造，采用商用级实木框架、CertiPUR-US 认证高弹坐垫与防抓抗污科技面料。",
    deliveryCopy:
      "下单后 7 天内完成出厂，采用公寓友好型重型纸箱分箱发货，免工具金属卡扣快速拼装。",
  },
  cart: {
    itemName: 'Kova 86" Box Sofa',
    itemVariant: "Oatmeal Performance Weave · 赠 3 个抱枕",
    unitPrice: 1885,
    freeThreshold: 2500,
    thresholdCopy: "免费升级白手套入户配送",
    supportBtnLabel: "需要帮助？",
  },
  account: {
    orderNumber: "订单 #AP-88312",
    orderStatus: "7 天快发排产中",
    itemTitle: 'Kova 86" Box Sofa · Oatmeal',
    orderNote:
      "预计 4 天内从 Baja California 自有工厂发出，12 块免费面料小样已签收。",
  },
};

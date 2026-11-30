import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

export const maidenHomeData: BrandFunnelData = {
  brandName: "Maiden Home",
  announcement: "免费寄送面料与木质小样 · 北卡罗来纳工坊手工按单定制",
  navItems: ["The Dining Edit", "Discover"],
  defaultTransparentHeader: false,
  products: [
    {
      id: "warren",
      name: "The Warren Sofa",
      price: "$3,150",
      unitPrice: 3150,
      tag: "按单定制",
      leadTime: "工期 6–8 周",
      swatches: [
        { id: "oyster", name: "Oyster 牡蛎白", material: "Performance Linen", hex: "#E6E1D6" },
        { id: "taupe", name: "Driftwood 浮木褐", material: "Textured Weave", hex: "#A4998C" },
        { id: "espresso", name: "Espresso 浓缩咖", material: "头层牛皮", hex: "#4A3F36" },
      ],
    },
    {
      id: "sullivan",
      name: "The Sullivan Sectional",
      price: "$5,450",
      unitPrice: 5450,
      tag: "工坊手作",
      leadTime: "工期 7–9 周",
      swatches: [
        { id: "ivory", name: "Ivory 象牙白", material: "美利奴羊毛", hex: "#F0F0E1" },
        { id: "pewter", name: "Pewter 锡灰", material: "丝绒 Velvet", hex: "#666666" },
      ],
    },
  ],
  pdpSpecs: {
    title: "The Warren Sofa",
    badgePrimary: "按单定制 · 6–8 周交付",
    badgeSecondary: "免费小样",
    basePrices: { '80"': 2850, '90"': 3150, '100"': 3450 },
    swatches: [
      { id: "oyster", name: "Oyster 牡蛎白", material: "Performance Linen", hex: "#E6E1D6" },
      { id: "driftwood", name: "Driftwood 浮木褐", material: "Textured Weave", hex: "#A4998C" },
      { id: "olive", name: "Olive 橄榄绿", material: "Performance Velvet", hex: "#5C6447" },
      { id: "espresso", name: "Espresso 浓缩咖", material: "头层牛皮", hex: "#41372F" },
      { id: "boucle", name: "Chalk Bouclé", material: "暂时缺货", hex: "#F5F2EB", outOfStock: true },
    ],
    craftCopy:
      "北卡罗来纳工坊采用烘干实木框架、8 向手工系弹簧与植物基高回弹海绵按单打造，全程零化学阻燃剂添加。",
    deliveryCopy:
      "下单后 6–8 周工坊完工，含预约式白手套入户摆放与包装回收服务。",
  },
  cart: {
    itemName: 'The Warren Sofa · 90"',
    itemVariant: "Oyster Performance Linen · 胡桃木腿",
    unitPrice: 3150,
    freeThreshold: 5000,
    thresholdCopy: "Trade 级免费白手套入户配送",
    supportBtnLabel: "联系顾问",
  },
  account: {
    orderNumber: "订单 #MH-40921",
    orderStatus: "工坊生产中",
    itemTitle: 'The Warren 90" Sofa · Oyster Linen',
    orderNote:
      "北卡罗来纳工坊已完成实木框架组装，预计白手套入户配送窗口：1 月 14 日 – 1 月 21 日。",
  },
};

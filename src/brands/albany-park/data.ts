import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

export const albanyParkData: BrandFunnelData = {
  brandName: "Albany Park",
  announcement: "Free White Glove Delivery & Three Free Pillows with any Sofa. Shop Now",
  navItems: ["Sofas & Sectionals", "Pillows", "Fabrics & Swatches", "Our Factory", "Sale"],
  defaultTransparentHeader: true,
  products: [
    {
      id: "kova-box",
      name: 'Kova 86" Box Sofa',
      price: "$1,885",
      unitPrice: 1885,
      tag: "Up to 30% Off",
      leadTime: "Built in 7 Days",
      swatches: [
        { id: "oat", name: "Oatmeal", material: "Performance Weave", hex: "#EFECE4" },
        { id: "rust", name: "Rust", material: "Performance Velvet", hex: "#8E4B32" },
        { id: "olive", name: "Olive", material: "Performance Velvet", hex: "#5A6248" },
      ],
    },
    {
      id: "kova-pit",
      name: "Kova Modular Pit Sectional",
      price: "$3,495",
      unitPrice: 3495,
      tag: "Best Seller",
      leadTime: "Box Delivery",
      swatches: [
        { id: "cream", name: "Cream", material: "Bouclé", hex: "#F4F3EE" },
        { id: "charcoal", name: "Charcoal", material: "Performance Weave", hex: "#413E3A" },
      ],
    },
  ],
  pdpSpecs: {
    title: 'Kova 86" Modular Box Sofa',
    badgePrimary: "Up to 30% Off",
    badgeSecondary: "Built in 7 Days",
    basePrices: { '80"': 1685, '90"': 1885, '100"': 2195 },
    swatches: [
      { id: "oat", name: "Oatmeal", material: "Performance Weave", hex: "#EFECE4" },
      { id: "rust", name: "Rust", material: "Performance Velvet", hex: "#8E4B32" },
      { id: "olive", name: "Olive", material: "Performance Velvet", hex: "#5A6248" },
      { id: "charcoal", name: "Charcoal", material: "Performance Weave", hex: "#413E3A" },
    ],
    craftCopy:
      "Manufactured in our own Baja California factory with commercial-grade hardwood frames, CertiPUR-US certified cushions, and pet-friendly performance fabrics.",
    deliveryCopy:
      "Leaves our factory floor within 7 days. Ships in apartment-friendly heavy-duty boxes with tool-free interlocking metal brackets.",
  },
  cart: {
    itemName: 'Kova 86" Box Sofa',
    itemVariant: "Oatmeal Performance Weave · 3 Free Pillows",
    unitPrice: 1885,
    freeThreshold: 2500,
    thresholdCopy: "Free White-Glove Delivery Upgrade",
    supportBtnLabel: "Need Help?",
  },
  account: {
    orderNumber: "Order #AP-88312",
    orderStatus: "Ships in 7 Days",
    itemTitle: 'Kova 86" Box Sofa · Oatmeal',
    orderNote:
      "Scheduled to leave Baja California factory in 4 days. 12 complimentary swatches delivered.",
  },
};

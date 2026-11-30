import type { BrandFunnelData } from "../../components/patterns/FunnelTemplates";

export const maidenHomeData: BrandFunnelData = {
  brandName: "Maiden Home",
  announcement: "Complimentary Upholstery & Wood Swatches · Handcrafted in North Carolina",
  navItems: ["The Dining Edit", "Discover"],
  defaultTransparentHeader: false,
  products: [
    {
      id: "warren",
      name: "The Warren Sofa",
      price: "$3,150",
      unitPrice: 3150,
      tag: "Made to Order",
      leadTime: "6–8 Weeks",
      swatches: [
        { id: "oyster", name: "Oyster", material: "Performance Linen", hex: "#E6E1D6" },
        { id: "taupe", name: "Driftwood", material: "Textured Weave", hex: "#A4998C" },
        { id: "espresso", name: "Espresso", material: "Top-Grain Leather", hex: "#4A3F36" },
      ],
    },
    {
      id: "sullivan",
      name: "The Sullivan Sectional",
      price: "$5,450",
      unitPrice: 5450,
      tag: "Handcrafted",
      leadTime: "7–9 Weeks",
      swatches: [
        { id: "ivory", name: "Ivory", material: "Merino Wool", hex: "#F0F0E1" },
        { id: "pewter", name: "Pewter", material: "Velvet", hex: "#666666" },
      ],
    },
  ],
  pdpSpecs: {
    title: "The Warren Sofa",
    badgePrimary: "Made to Order · 6–8 Weeks",
    badgeSecondary: "Free Swatches",
    basePrices: { '80"': 2850, '90"': 3150, '100"': 3450 },
    swatches: [
      { id: "oyster", name: "Oyster", material: "Performance Linen", hex: "#E6E1D6" },
      { id: "driftwood", name: "Driftwood", material: "Textured Weave", hex: "#A4998C" },
      { id: "olive", name: "Olive", material: "Performance Velvet", hex: "#5C6447" },
      { id: "espresso", name: "Espresso", material: "Top-Grain Leather", hex: "#41372F" },
      { id: "boucle", name: "Chalk Bouclé", material: "Backordered", hex: "#F5F2EB", outOfStock: true },
    ],
    craftCopy:
      "Kiln-dried solid hardwood frame paired with 8-way hand-tied springs and renewable soy-based high-resilience foam cores. Zero flame-retardant chemicals.",
    deliveryCopy:
      "Handcrafted to order in North Carolina (6–8 weeks). Includes scheduled white-glove in-room placement and packaging removal.",
  },
  cart: {
    itemName: 'The Warren Sofa · 90"',
    itemVariant: "Oyster Performance Linen · Walnut Legs",
    unitPrice: 3150,
    freeThreshold: 5000,
    thresholdCopy: "Complimentary Trade White-Glove Delivery",
    supportBtnLabel: "Customer Support",
  },
  account: {
    orderNumber: "Order #MH-40921",
    orderStatus: "In Craft Production",
    itemTitle: 'The Warren 90" Sofa · Oyster Linen',
    orderNote:
      "North Carolina workshop frame assembly completed. Estimated white-glove delivery window: Jan 14 – Jan 21.",
  },
};

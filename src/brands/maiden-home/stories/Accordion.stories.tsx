import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "../../../components/primitives";

const meta: Meta<typeof Accordion> = {
  title: "Maiden Home/Primitives/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 实测折叠面板（PLP Filters 手风琴与 PDP 工艺/配送折叠区）：使用 Maison Neue 字族、极细分割线与 0px 建筑锐角语言。",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    allowMultiple: false,
    items: [
      {
        id: "craft",
        title: "North Carolina Craftsmanship",
        defaultOpen: true,
        content:
          "Kiln-dried solid hardwood frame, 8-way hand-tied springs, and soy-based foam cores made to order.",
      },
      {
        id: "dimensions",
        title: "Dimensions & Doorway Clearance",
        content: 'Overall 90" W × 38" D × 32" H · Minimum doorway clearance 28".',
      },
      {
        id: "delivery",
        title: "White-Glove Delivery & Returns",
        content: "In-room placement and packaging removal included. 30-day return window.",
      },
    ],
  },
};

export const PLPFilterMultiple: Story = {
  args: {
    allowMultiple: true,
    items: [
      { id: "silhouette", title: "Silhouette", defaultOpen: true, content: "Sofas · Sectionals · Modular Seating" },
      { id: "material", title: "Upholstery", defaultOpen: true, content: "Performance Linen · Velvet · Leather" },
    ],
  },
};

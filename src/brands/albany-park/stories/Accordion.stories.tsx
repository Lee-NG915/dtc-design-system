import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "../../../components/primitives";

const meta: Meta<typeof Accordion> = {
  title: "Albany Park/Primitives/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 折叠面板（用于 PDP 7 天出厂说明、公寓盒装尺寸与免费 12 块面料小样政策）。",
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
        id: "box-delivery",
        title: "Box Delivery & Apartment Fit",
        defaultOpen: true,
        content:
          "Ships in manageable heavy-duty boxes engineered to fit narrow stairwells, doorways, and elevators.",
      },
      {
        id: "factory",
        title: "Built in 7 Days · Our Own Factory",
        content:
          "Custom-built in Baja California with commercial-grade hardwood frames and CertiPUR-US foams.",
      },
      {
        id: "warranty",
        title: "Limited Lifetime Warranty",
        content: "Covered by the Maker's Warranty on frame and modular brackets.",
      },
    ],
  },
};

export const PLPFilterMultiple: Story = {
  args: {
    allowMultiple: true,
    items: [
      { id: "collection", title: "Collection", defaultOpen: true, content: "Kova Box · Kova Pillow · Barton · Lido" },
      { id: "fabric", title: "Performance Fabric", defaultOpen: true, content: "Pet-Friendly Velvet · Bouclé · Performance Weave" },
    ],
  },
};

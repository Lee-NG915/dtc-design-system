import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";

const meta: Meta<typeof Badge> = {
  title: "Albany Park/Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: { brand: "albany-park" },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: "Up to 30% Off", tone: "sale" },
};

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge tone="sale">Up to 30% Off (#786554)</Badge>
      <Badge tone="inverse">Built in 7 Days</Badge>
      <Badge tone="neutral">12 Free Swatches</Badge>
    </div>
  ),
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";

const meta: Meta<typeof Badge> = {
  title: "Maiden Home/Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: { brand: "maiden-home" },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: "Made to Order · 6–8 Weeks", tone: "neutral" },
};

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge tone="neutral">Complimentary Swatches</Badge>
      <Badge tone="sale">New Collection</Badge>
      <Badge tone="inverse">Trade & Contract</Badge>
    </div>
  ),
};

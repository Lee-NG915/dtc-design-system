import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";

const meta: Meta<typeof Badge> = {
  title: "Albany Park/基础组件/标签徽章 Badge",
  id: "albany-park-primitives-badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: { brand: "albany-park" },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  name: "默认标签",
  args: { children: "最高 7 折", tone: "sale" },
};

export const AllTones: Story = {
  name: "语义色变体",
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge tone="sale">最高 7 折 (#786554)</Badge>
      <Badge tone="inverse">7 天极速出厂</Badge>
      <Badge tone="neutral">免费 12 块面料小样</Badge>
    </div>
  ),
};

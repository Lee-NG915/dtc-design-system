import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";

const meta: Meta<typeof Badge> = {
  title: "Maiden Home/基础组件/标签徽章 Badge",
  id: "maiden-home-primitives-badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: { brand: "maiden-home" },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  name: "默认标签",
  args: { children: "按单定制 · 6–8 周", tone: "neutral" },
};

export const AllTones: Story = {
  name: "语义色变体",
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge tone="neutral">免费面料小样</Badge>
      <Badge tone="sale">当季新品</Badge>
      <Badge tone="inverse">Trade 设计师计划</Badge>
    </div>
  ),
};

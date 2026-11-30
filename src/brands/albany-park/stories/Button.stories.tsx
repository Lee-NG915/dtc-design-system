import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/primitives";

const meta: Meta<typeof Button> = {
  title: "Albany Park/Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 按钮矩阵：4px 轻圆角深炭实心按钮（#413E3A，移动端弹窗实测）与暖棕促销 Accent（#786554）；同时展示首页实测白字透明下划线在浅底上的对比度隐患。",
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["solid", "outline", "accent", "ghost", "underline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: { children: "Shop the Holiday Sale", variant: "solid", size: "md" },
};

export const VariantMatrix: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button variant="solid">Solid Charcoal (#413E3A)</Button>
        <Button variant="accent">Sale Brown (#786554)</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="underline">Explore Kova</Button>
      </div>
      <div
        style={{
          padding: 18,
          background: "linear-gradient(135deg, #D5C8B8 0%, #BFA995 100%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Button variant="underline" style={{ color: "#FFFFFF" }}>
          Live Hero Shop Now (白字叠浅底实测)
        </Button>
        <span style={{ fontSize: 12, color: "#413E3A" }}>← 打开底部 Accessibility 面板查看对比度警告</span>
      </div>
    </div>
  ),
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/primitives";

const meta: Meta<typeof Button> = {
  title: "Albany Park/基础组件/按钮 Button",
  id: "albany-park-primitives-button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 按钮矩阵：实测 4px 轻圆角深炭实心按钮（#413E3A / PDP 63px 加购按钮）与暖棕促销 Accent（#786554）；同时展示首页实测白字透明下划线在浅底上的对比度隐患。",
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
  name: "基础按钮",
  args: { children: "选购假日大促专区", variant: "solid", size: "md" },
};

export const VariantMatrix: Story = {
  name: "变体与尺寸矩阵",
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button variant="solid">深炭实心 (#413E3A)</Button>
        <Button variant="accent">促销暖棕 (#786554)</Button>
        <Button variant="outline">描边按钮 Outline</Button>
        <Button variant="ghost">透明幽灵 Ghost</Button>
        <Button variant="underline">探索 Kova 系列</Button>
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
          Shop Now（首屏白字叠浅底实测）
        </Button>
        <span style={{ fontSize: 12, color: "#413E3A" }}>← 打开底部 Accessibility 面板查看对比度警告</span>
      </div>
    </div>
  ),
};

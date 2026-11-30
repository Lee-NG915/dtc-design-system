import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/primitives";

const meta: Meta<typeof Button> = {
  title: "Maiden Home/基础组件/按钮 Button",
  id: "maiden-home-primitives-button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 全漏斗实测按钮规范：全站 0px 锐角、0.56px 字距；PDP 实测 47px 纯黑实心 Add to Cart 与 1px 黑框 Customize；Cart 页实测 2px 粗实线黑框 Outline（#1A1A1A）与 #303B43 板岩蓝 Accent 订阅按钮。",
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
  args: { children: "免费申领面料小样", variant: "solid", size: "md" },
};

export const VariantMatrix: Story = {
  name: "变体与尺寸矩阵",
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button variant="solid">实心纯黑 (#000000)</Button>
        <Button variant="outline">粗框描边 (Cart 2px)</Button>
        <Button variant="accent">板岩蓝强调 (#303B43)</Button>
        <Button variant="ghost">透明幽灵 Ghost</Button>
        <Button variant="underline">极简下划线链接</Button>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button size="sm">小号 (34px)</Button>
        <Button size="md">中号 (47px)</Button>
        <Button size="lg">大号 (52px)</Button>
        <Button loading>提交中</Button>
        <Button disabled>不可用</Button>
      </div>
    </div>
  ),
};

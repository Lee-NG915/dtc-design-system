import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/primitives";

const meta: Meta<typeof Button> = {
  title: "Maiden Home/Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 全漏斗实测按钮规范：全站 0px 锐角、0.56px 字距；Cart 页实测 2px 粗实线黑框 Outline（#1A1A1A）与 #303B43 Slate Blue Accent 订阅按钮。",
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
  args: { children: "Order Free Swatches", variant: "solid", size: "md" },
};

export const VariantMatrix: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button variant="solid">Solid (#000000)</Button>
        <Button variant="outline">Outline (2px Cart Support)</Button>
        <Button variant="accent">Accent (#303B43 Sign Up)</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="underline">Editorial Link</Button>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Button size="sm">Small (34px)</Button>
        <Button size="md">Medium (44px)</Button>
        <Button size="lg">Large (52px)</Button>
        <Button loading>Submitting</Button>
        <Button disabled>Unavailable</Button>
      </div>
    </div>
  ),
};

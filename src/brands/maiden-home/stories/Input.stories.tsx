import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../../../components/primitives";

const meta: Meta<typeof Input> = {
  title: "Maiden Home/基础组件/输入框 Input",
  id: "maiden-home-primitives-input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 实测表单输入规范（PLP 41px / Account 47px / Cart 56px）：0px 锐角，无顶/侧边线的极简单边下划线输入框。",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  name: "基础输入",
  args: {
    label: "电子邮箱",
    placeholder: "you@domain.com",
    helperText: "实测源自 Maiden Home /collections/sofas 与 /cart（0px 单边下划线规范）。",
  },
};

export const StateMatrix: Story = {
  name: "状态矩阵",
  render: () => (
    <div style={{ maxWidth: 400, display: "grid", gap: 18 }}>
      <Input label="默认单边下划线输入" placeholder="请输入电子邮箱" />
      <Input
        label="校验错误态"
        defaultValue="invalid@"
        errorMessage="请输入格式正确的电子邮箱地址。"
      />
      <Input label="禁用态" defaultValue="美国站 (USD)" disabled />
    </div>
  ),
};

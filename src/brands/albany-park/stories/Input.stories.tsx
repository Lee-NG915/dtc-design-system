import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../../../components/primitives";

const meta: Meta<typeof Input> = {
  title: "Albany Park/基础组件/输入框 Input",
  id: "albany-park-primitives-input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 实测表单输入规范（移动端弹窗与 Cart 50px 订阅框）：4px 轻圆角全边框盒状输入框（#2A2A2A 描边）。",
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
    placeholder: "输入邮箱领取最高 7 折优惠",
    helperText: "实测源自 Albany Park 留资弹窗与 Cart 页 4px 全边框盒状输入规范。",
  },
};

export const StateMatrix: Story = {
  name: "状态矩阵",
  render: () => (
    <div style={{ maxWidth: 400, display: "grid", gap: 18 }}>
      <Input label="名字（First Name）" placeholder="请输入名字" />
      <Input
        label="校验错误态"
        defaultValue="bad-email"
        errorMessage="请输入有效的电子邮箱以解锁假日大促折扣。"
      />
      <Input label="禁用态" defaultValue="免费白手套入户配送" disabled />
    </div>
  ),
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../../../components/primitives";

const meta: Meta<typeof Input> = {
  title: "Albany Park/Primitives/Input & FormField",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 实测表单输入规范（源自移动端留资弹窗 First Name / Email 输入框）：4px 轻圆角全边框盒状输入框（#2A2A2A 描边）。",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email for up to 30% off",
    helperText: "4px full-bordered box input extracted from Albany Park modal.",
  },
};

export const StateMatrix: Story = {
  render: () => (
    <div style={{ maxWidth: 400, display: "grid", gap: 18 }}>
      <Input label="First Name" placeholder="First Name" />
      <Input
        label="Email (Error State)"
        defaultValue="bad-email"
        errorMessage="Please enter a valid email to unlock holiday sale pricing."
      />
      <Input label="Disabled Field" defaultValue="Free White Glove Delivery" disabled />
    </div>
  ),
};

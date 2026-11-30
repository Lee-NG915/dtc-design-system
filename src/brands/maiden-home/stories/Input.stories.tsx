import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../../../components/primitives";

const meta: Meta<typeof Input> = {
  title: "Maiden Home/Primitives/Input & FormField",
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
  args: {
    label: "Email address",
    placeholder: "you@domain.com",
    helperText: "Extracted from Maiden Home /collections/sofas & /cart (0px underline).",
  },
};

export const StateMatrix: Story = {
  render: () => (
    <div style={{ maxWidth: 400, display: "grid", gap: 18 }}>
      <Input label="Default Underline Input" placeholder="Email address" />
      <Input
        label="Validation Error"
        defaultValue="invalid@"
        errorMessage="Please enter a valid email address."
      />
      <Input label="Disabled" defaultValue="United States (USD)" disabled />
    </div>
  ),
};

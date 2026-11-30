import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { QuantityStepper } from "../../../components/primitives";

const meta: Meta<typeof QuantityStepper> = {
  title: "Maiden Home/基础组件/数量步进器 QuantityStepper",
  id: "maiden-home-primitives-stepper",
  component: QuantityStepper,
  tags: ["autodocs"],
  parameters: { brand: "maiden-home" },
};
export default meta;

export const Interactive: StoryObj = {
  name: "交互演示",
  render: () => {
    const [qty, setQty] = useState(1);
    return <QuantityStepper value={qty} min={1} max={5} onChange={setQty} />;
  },
};

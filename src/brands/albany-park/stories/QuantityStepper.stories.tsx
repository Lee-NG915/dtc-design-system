import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { QuantityStepper } from "../../../components/primitives";

const meta: Meta<typeof QuantityStepper> = {
  title: "Albany Park/Primitives/QuantityStepper",
  component: QuantityStepper,
  tags: ["autodocs"],
  parameters: { brand: "albany-park" },
};
export default meta;

export const Interactive: StoryObj = {
  render: () => {
    const [qty, setQty] = useState(1);
    return <QuantityStepper value={qty} min={1} max={5} onChange={setQty} />;
  },
};

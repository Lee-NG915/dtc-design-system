import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SwatchSelector } from "../../../components/primitives";
import { maidenHomeData } from "../data";

const meta: Meta<typeof SwatchSelector> = {
  title: "Maiden Home/Primitives/SwatchSelector",
  component: SwatchSelector,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 全站唯一圆角元素（`:root --variant-pills-radius: 40px`）：用于高客单定制面料与实木饰面选择，支持键盘与缺货态。",
      },
    },
  },
};
export default meta;

export const Interactive: StoryObj = {
  render: () => {
    const [val, setVal] = useState("oyster");
    return (
      <div style={{ maxWidth: 360 }}>
        <SwatchSelector
          label="Upholstery"
          options={maidenHomeData.pdpSpecs.swatches}
          value={val}
          onChange={setVal}
        />
      </div>
    );
  },
};

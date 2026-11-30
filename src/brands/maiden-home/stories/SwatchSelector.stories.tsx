import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SwatchSelector } from "../../../components/primitives";
import { maidenHomeData } from "../data";

const meta: Meta<typeof SwatchSelector> = {
  title: "Maiden Home/基础组件/面料色卡 SwatchSelector",
  id: "maiden-home-primitives-swatch",
  component: SwatchSelector,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 全站唯一圆角元素（`:root --variant-pills-radius: 40px`）：用于高客单定制面料与实木饰面选择，支持键盘方向切换与缺货态标注。",
      },
    },
  },
};
export default meta;

export const Interactive: StoryObj = {
  name: "交互演示",
  render: () => {
    const [val, setVal] = useState("oyster");
    return (
      <div style={{ maxWidth: 360 }}>
        <SwatchSelector
          label="面料材质"
          options={maidenHomeData.pdpSpecs.swatches}
          value={val}
          onChange={setVal}
        />
      </div>
    );
  },
};

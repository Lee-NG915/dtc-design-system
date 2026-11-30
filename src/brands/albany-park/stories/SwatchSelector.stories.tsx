import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SwatchSelector } from "../../../components/primitives";
import { albanyParkData } from "../data";

const meta: Meta<typeof SwatchSelector> = {
  title: "Albany Park/基础组件/面料色卡 SwatchSelector",
  id: "albany-park-primitives-swatch",
  component: SwatchSelector,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 免费 12 块面料小样选择器（PLP 28px / PDP 30px、2px 微圆角方片实测）：主打防抓抗污的 Performance Velvet / Bouclé / Weave 面料。",
      },
    },
  },
};
export default meta;

export const Interactive: StoryObj = {
  name: "交互演示",
  render: () => {
    const [val, setVal] = useState("oat");
    return (
      <div style={{ maxWidth: 360 }}>
        <SwatchSelector
          label="科技面料"
          options={albanyParkData.pdpSpecs.swatches}
          value={val}
          onChange={setVal}
        />
      </div>
    );
  },
};

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SwatchSelector } from "../../../components/primitives";
import { albanyParkData } from "../data";

const meta: Meta<typeof SwatchSelector> = {
  title: "Albany Park/Primitives/SwatchSelector",
  component: SwatchSelector,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 免费 12 块面料小样选择器：主打耐抓耐脏的 Performance Velvet / Bouclé / Weave 面料。",
      },
    },
  },
};
export default meta;

export const Interactive: StoryObj = {
  render: () => {
    const [val, setVal] = useState("oat");
    return (
      <div style={{ maxWidth: 360 }}>
        <SwatchSelector
          label="Performance Fabric"
          options={albanyParkData.pdpSpecs.swatches}
          value={val}
          onChange={setVal}
        />
      </div>
    );
  },
};

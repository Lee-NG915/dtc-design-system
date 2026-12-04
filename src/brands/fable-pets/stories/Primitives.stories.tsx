import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { fablePetsData } from "../data";

const meta: Meta = { title: "Fable Pets/基础组件", id: "fable-pets-primitives", parameters: { brand: "fable-pets" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "size", title: "Recommended sizing / dimensions", defaultOpen: true, content: 'XS/S：1–20 lbs，5/8" × 48"；M：21–50 lbs，1" × 50"；L/XL：50–100 lbs，1" × 60"。尺码硬件不同。' },
    { id: "material", title: "Materials and care", content: "Coated webbing + matte black aluminum hardware；织带由五金螺栓固定。用干净布去除污物和液体，Support FAQ 将牵引绳列为手洗。" },
    { id: "claims", title: "Key features · 文案核对", content: "同页分别出现 300lbs pull force 与 350lbs force；本组件只展示冲突，不把任何一个值当作安全或耐久实测。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Add To Cart · $49</Button>
    <Button variant="outline">选择 M 码</Button>
    <Button variant="ghost">查看 Real Pets</Button>
    <Button variant="underline">30 天退换</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="新品与促销邮箱" placeholder="输入电子邮件地址" helperText="0px 输入框圆角 + 48px 实测高度；不保存真实输入。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Blush / M · InStock</Badge>
    <Badge tone="neutral">4.7 · 20 visible reviews</Badge>
    <Badge tone="sale">20% code banner · not tested</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("blush");
    return <div style={{ maxWidth: 420 }}><SwatchSelector label="Color" options={fablePetsData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />;
  },
};

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { cowboyData } from "../data";

const meta: Meta = { title: "Cowboy/基础组件", id: "cowboy-primitives", parameters: { brand: "cowboy" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "delivery", title: "Delivery", defaultOpen: true, content: "Target delivery: February 2027。运费按收货地址在结账计算。" },
    { id: "returns", title: "14-day return", content: "保留原包装；价值减损与 €79 替换纸箱条款见官方政策。" },
    { id: "service", title: "Service & warranty", content: "200+ service locations · 2-year warranty。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Configure yours</Button>
    <Button variant="outline">Book a test ride</Button>
    <Button variant="ghost">Change model</Button>
    <Button variant="underline">Get the highlights</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="试骑地址" placeholder="Enter your full address" helperText="对应公开试骑页的地址查询入口。" />
    <Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效地址或邮箱。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Last chance for Dawn</Badge>
    <Badge tone="neutral">2-year warranty</Badge>
    <Badge tone="sale">February 2027</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("black");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={cowboyData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />;
  },
};

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { tenwaysData } from "../data";

const meta: Meta = { title: "TENWAYS/基础组件", id: "tenways-primitives", parameters: { brand: "tenways" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "shipping", title: "Shipping", defaultOpen: true, content: "Ships in 3–5 business days；这是发货表述，不是必达承诺。" },
    { id: "returns", title: "14-Day Trial / Returns", content: "原包装、回程运费和 $200 补货费条件需与试用承诺一起阅读。" },
    { id: "service", title: "Service & warranty", content: "Find a Store · Test Ride / Service Center · 2-year warranty。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="accent">Add to cart</Button>
    <Button variant="solid">Order now</Button>
    <Button variant="outline">Compare E-Bikes</Button>
    <Button variant="underline">Find a Store</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="门店查询" placeholder="Enter your location" helperText="对应公开服务伙伴页的门店搜索。" />
    <Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效地址或邮箱。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="sale">$300 Off</Badge>
    <Badge tone="inverse">14-Day Trial</Badge>
    <Badge tone="neutral">2-year warranty</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("sky-blue");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={tenwaysData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />;
  },
};

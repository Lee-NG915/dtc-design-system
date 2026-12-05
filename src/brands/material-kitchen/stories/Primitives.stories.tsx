import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { materialKitchenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Material Kitchen/基础组件", id: "material-kitchen-primitives", parameters: { brand: "material-kitchen" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "specifications", title: "Specifications · 官网自述", defaultOpen: true, content: "Japanese high-carbon and stainless steel；matte stain-resistant composite handle；8\" blade；13.5\" total length；13° edge。" },
    { id: "construction-care", title: "Full tang / Care", content: "品牌称钢材延伸入手柄形成 full tang；Care 为 Hand-wash recommended。没有本研究实物耐久或安全测试。" },
    { id: "sets", title: "Single / Set / Policy boundary", content: "$105 为单刀。PLP 另列 Trio $195/$225、Knives + Stand $295/$335、Luxury Bundle $395/$460；套装内容、退换和质保全文未核。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Add to cart · $105</Button>
    <Button variant="outline">Cool Neutral</Button>
    <Button variant="ghost">Hand-wash recommended</Button>
    <Button variant="underline">Returns 入口 · 全文未采</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="搜索刀具" placeholder="仅本地演示" helperText="60px 来自 PDP 数量输入实测并抽象到主题；未提交任何数据。" />
    <Input label="校验错误态" defaultValue="invalid-input" errorMessage="请输入有效内容。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Cool Neutral · $105</Badge>
    <Badge tone="neutral">4.9 · 203 visible reviews</Badge>
    <Badge tone="neutral">C 级 · 库存未验证</Badge>
    <Badge tone="sale">PLP set pricing · contents unverified</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("cool-neutral");
    return <div style={{ maxWidth: 420 }}><SwatchSelector label="Color" options={materialKitchenData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">本地交互演示；组件上限不是库存或购买限制证据。</p></div>;
  },
};

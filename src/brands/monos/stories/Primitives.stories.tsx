import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { monosData } from "../data";

const meta: Meta = { title: "Monos/基础组件", id: "monos-primitives", parameters: { brand: "monos" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "specs", title: "SPECS", defaultOpen: true, content: "购买前同时核对型号、外部尺寸、重量、容量和航空公司限制。" },
    { id: "model", title: "Change Model", content: "Classic、Pro、Expandable、Hybrid 与 Aluminum 属于不同结构，价格不可混用。" },
    { id: "returns", title: "WARRANTY & RETURNS", content: "从当前 FAQ 核对 100 天试用、原始状态、包装和退货费用，不把 trial 理解为无条件免费退货。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">加入购物袋 · $234</Button>
    <Button variant="outline">比较型号</Button>
    <Button variant="ghost">切换配色</Button>
    <Button variant="underline">Warranty & Returns</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="缺货通知邮箱" placeholder="输入电子邮件地址" helperText="2px 微圆角 + 治理后 48px 触控高度。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Classic</Badge>
    <Badge tone="neutral">14 colours</Badge>
    <Badge tone="sale">$234 促销快照</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("desert-taupe");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={monosData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />;
  },
};

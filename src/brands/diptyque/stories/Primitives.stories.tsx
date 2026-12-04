import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { diptyqueData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Diptyque/基础组件", id: "diptyque-primitives", parameters: { brand: "diptyque" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "transparency", title: "Full transparency", defaultOpen: true, content: "展示官方成分与透明度入口，不把品牌描述当作本次实物检测。" },
    { id: "sample", title: "对应 trial sample", content: "政策写明每单香水有对应样品；它用于降低先试风险，不等于正装拆封后可退。" },
    { id: "returns", title: "线上未开封 30 天", content: "收货未满 30 天、未开封、原状态和原包装；线上订单不能退回门店。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Add to bag — US$260</Button>
    <Button variant="outline">Reserve in store</Button>
    <Button variant="ghost">选择 75ml</Button>
    <Button variant="underline">Learn more about returns</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="品牌资讯邮箱" placeholder="输入电子邮件地址" helperText="仅组件演示，不提交或保存任何信息。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Eau de parfum</Badge>
    <Badge tone="neutral">75ml · ROSEP75C</Badge>
    <Badge tone="sale">Schema InStock snapshot</Badge>
  </div>,
};

export const EditionSwatches: StoryObj = {
  name: "版本色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("classic-75");
    return <div style={{ maxWidth: 420 }}><SwatchSelector label="版本（抽象色标，非气味判断）" options={diptyqueData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} onChange={setValue} />;
  },
};

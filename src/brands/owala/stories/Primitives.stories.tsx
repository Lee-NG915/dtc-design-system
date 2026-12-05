import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { owalaUiColors } from "../data";
import "../brand.css";

const meta: Meta = { title: "Owala/基础组件", id: "owala-primitives", parameters: { brand: "owala" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion · 证据边界",
  render: () => <Accordion items={[
    { id: "plp", title: "PLP 可见规格", defaultOpen: true, content: "FreeSip 样本为 Stainless Steel 24oz / 32oz；不是 FreeSip Twist PDP 规格，也不是完整容量清单。" },
    { id: "mechanism", title: "杯盖与饮用方式", content: "指定 PDP 区域不可用，机制未采集；不根据产品名或商品图补写。" },
    { id: "policies", title: "配送 / 保修 / 退换", content: "只见到空车税费与运费结算提示，以及 Limited Lifetime Warranty 信任文案；条款正文未取得。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button · 文案来源",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Shop FreeSip</Button>
    <Button variant="accent">Customize Now</Button>
    <Button variant="outline">Homepage</Button>
    <Button variant="ghost">Filter and Sort</Button>
    <Button variant="underline">Warranty · 条款未采集</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input · 本地抽象",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="Search · 本地抽象" placeholder="不输入个人信息" helperText="64px 来自本次公开输入控件 computed 高度；不是账户或结账字段。" />
    <Input label="校验错误态 · 本地组件" defaultValue="invalid" errorMessage="本地校验演示，不是 Owala 原站行为。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Japan · $ 页面标价</Badge>
    <Badge tone="neutral">PDP · Region unavailable</Badge>
    <Badge tone="sale">PLP · Out of Stock - Notify Me</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "UI 色卡 SwatchSelector · 非商品颜色",
  render: () => {
    const [value, setValue] = useState("ui-graphite");
    return <div style={{ maxWidth: 520 }}><SwatchSelector label="UI tokens（不是瓶身颜色）" options={owalaUiColors} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper · 本地行为",
  render: () => {
    const [value, setValue] = useState(1);
    return <div><QuantityStepper value={value} min={1} max={5} onChange={setValue} /><p>仅组件行为演示；未加购，Owala 数量控件未实测。</p></div>;
  },
};

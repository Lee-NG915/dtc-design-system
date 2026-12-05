import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { swellUiColors } from "../data";
import "../brand.css";

const meta: Meta = { title: "S'well/基础组件", id: "swell-primitives", parameters: { brand: "swell" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion · 证据边界",
  render: () => <Accordion items={[
    { id: "product", title: "首页代表产品文案", defaultOpen: true, content: "The 18oz Glass Original Bottle；Pure glass. Zero plastic. Crisp, clean sips every time.；SHOP NOW。只来自首页静态 HTML。" },
    { id: "pdp", title: "PDP / 库存 / 机制", content: "候选 PDP 返回 429 / local_rate_limited；价格、变体、库存、杯盖、饮用方式、保温和防漏均未采集。" },
    { id: "policies", title: "配送 / 保修 / 退换", content: "只有 $30 免运费横幅和 Shipping & Returns / Warranty 入口；条款正文、地区、费用、包装和排除项未知。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button · 首页文案与本地状态",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">SHOP NOW · 首页文案</Button>
    <Button variant="accent">Secondary Blue · 源码 token</Button>
    <Button variant="outline">Shipping & Returns · 仅入口</Button>
    <Button variant="ghost" disabled>PDP 429 · 未采集</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input · 本地抽象",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="E-mail · 首页订阅抽象" placeholder="不输入真实邮箱" helperText="源码输入高 3.125rem、radius 0px；未实测提交行为。" />
    <Input label="校验错误态 · 本地组件" defaultValue="invalid" errorMessage="本地校验演示，不是 S'well 原站行为。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Homepage · static HTML</Badge>
    <Badge tone="neutral">PDP · HTTP 429</Badge>
    <Badge tone="sale">Performance · not_collected</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "UI 色卡 SwatchSelector · 非商品颜色",
  render: () => {
    const [value, setValue] = useState("ui-button");
    return <div style={{ maxWidth: 520 }}><SwatchSelector label="UI tokens（不是瓶身颜色）" options={swellUiColors} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper · 本地行为",
  render: () => {
    const [value, setValue] = useState(1);
    return <div><QuantityStepper value={value} min={1} max={5} onChange={setValue} /><p>仅组件行为演示；S'well 购物车与数量控件未采集。</p></div>;
  },
};

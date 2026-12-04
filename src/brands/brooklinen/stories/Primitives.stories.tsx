import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { brooklinenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Brooklinen/基础组件", id: "brooklinen-primitives", parameters: { brand: "brooklinen" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "included", title: "套装与材质", defaultOpen: true, content: "Queen 含 1 Flat、1 Fitted、2 Pillowcases；100% long-staple cotton，270 TC。" },
  { id: "size", title: "Queen 尺寸", content: "Fitted 60\" × 80\" × 16\"；Flat 92\" × 104\"；Pillowcases 20\" × 27\"。" },
  { id: "care", title: "护理与退货", content: "冷水同色机洗、低温烘干；most products 365 天退货，$9.95 退货费。" },
]} /> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">加入购物袋 · $149.25</Button><Button variant="outline">Queen · Solid White</Button><Button variant="ghost">查看 Size Guide</Button><Button variant="underline">365 天退货条款</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="床品资讯邮箱" placeholder="输入电子邮件地址" helperText="20px 圆角 + 56px 高度来自公开表单实测。" /><Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">BEST SELLER</Badge><Badge tone="neutral">270 TC</Badge><Badge tone="sale">25% off · sample</Badge></div> };
export const ColorSwatches: StoryObj = { name: "面料色卡 SwatchSelector", render: () => { const [value, setValue] = useState("solid-white"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color · Solid White 样本" options={brooklinenData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />; } };

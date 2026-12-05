import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { leuchtturm1917Data } from "../data";
import "../brand.css";

const meta: Meta = { title: "LEUCHTTURM1917/基础组件", id: "leuchtturm1917-primitives", parameters: { brand: "leuchtturm1917" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "paper", title: "Paper · 官网自述", defaultOpen: true, content: "80 g/m², slightly chamois coloured, FSC-certified; 251 numbered pages. 未实测书写、透墨或手感。" },
  { id: "return", title: "Return · 30 天商业退货", content: "条款写 delivery 后 30 天内、客户承担费用、商品保持交付状态，定制品排除；不与 14 天法定撤回混写。" },
  { id: "withdrawal", title: "Withdrawal · 14 天", content: "从占有商品起 14 天；通知后 14 天内寄回；德国境内直接退货运费由卖方承担，个性化商品排除。" },
]}/>};
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Add to Cart · €24.50</Button><Button variant="outline">Personalize</Button><Button variant="ghost">Continue shopping</Button><Button variant="underline">Shipping costs</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索型号" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效内容。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">SKU 400433</Badge><Badge tone="neutral">EUR 24.50 incl. VAT</Badge><Badge tone="sale">Gold · Dotted</Badge><Badge tone="neutral">C 级 · 不换汇</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("gold"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="Cover" options={leuchtturm1917Data.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">组件上限不是库存或购买限制。</p></div>; } };

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { olaplexData } from "../data";
import "../brand.css";

const meta: Meta = { title: "OLAPLEX/基础组件", id: "olaplex-primitives", parameters: { brand: "olaplex" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "use", title: "3-minute pre-shampoo · 官网自述", defaultOpen: true, content: "页面写 3-minute pre-shampoo treatment；品牌称 immediately repair damage for softer, stronger hair。未做发丝实验。" },
  { id: "claims", title: "Key benefits / formulation", content: "Free of SLS/SLES、protein-free、repairs all damage types 等均为页面文案；不升级为独立临床结论。" },
  { id: "purchase", title: "One-time / Subscribe / Shipping", content: "100mL one-time $34、订阅 10% 为 $30.60；Free Shipping on $50+。完整订阅、配送、退货与地区条款未在结账验证。" },
]}/> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">ADD TO CART</Button><Button variant="outline">FULL SIZE (100ML)</Button><Button variant="ghost">Subscribe & Save $30.60</Button><Button variant="underline">Shipping & Returns</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索护理" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="邮箱错误态" defaultValue="invalid" errorMessage="请输入有效邮箱。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">FULL SIZE · 100ML</Badge><Badge tone="neutral">USD 34.00</Badge><Badge tone="sale">Subscribe $30.60</Badge><Badge tone="neutral">B 级 · 容量不同</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("black"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="UI reference" options={olaplexData.pdpSpecs.swatches} value={value} onChange={setValue} /><p role="note" style={{ fontSize: 12 }}>颜色仅作界面参考，不是发色或商品 SKU。</p></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">上限不是库存、订阅或购买限制。</p></div>; } };

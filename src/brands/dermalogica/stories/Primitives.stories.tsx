import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { dermalogicaData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Dermalogica/基础组件", id: "dermalogica-primitives", parameters: { brand: "dermalogica" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "benefits", title: "Benefits · 官网自述", defaultOpen: true, content: "Soap-free foaming gel; removes impurities, oiliness and debris; contains Quillaja Saponaria, Balm Mint and Lavender extracts. 未做临床或肤质适用性测试。" },
  { id: "frequency", title: "One-time / Subscribe", content: "8.4 oz 当前一/订阅均显示 USD 49；订阅文案为 free shipping + $20-value gift，每 3 个月配送，取消与资格条款未完整验证。" },
  { id: "returns", title: "Shipping / Returns", content: "顶部写 complimentary shipping on all orders, no minimum or code needed；PDP 写 free 30-day returns。完整政策、地区与排除项未在结账核验。" },
]}/> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">ADD TO CART · $49.00</Button><Button variant="outline">8.4 oz · Best Seller</Button><Button variant="ghost">Subscribe · $49.00</Button><Button variant="underline">FIND YOUR ROUTINE</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索产品" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="邮箱错误态" defaultValue="invalid" errorMessage="请输入有效邮箱。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">8.4 oz / 250mL</Badge><Badge tone="neutral">USD 49.00</Badge><Badge tone="sale">Best Seller</Badge><Badge tone="neutral">订阅同价 · 礼物权益</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("skin-blue"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="UI reference" options={dermalogicaData.pdpSpecs.swatches} value={value} onChange={setValue} /><p role="note" style={{ fontSize: 12 }}>色值只作界面参考，不是商品 SKU。</p></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">组件上限不是库存、订阅或购买限制。</p></div>; } };

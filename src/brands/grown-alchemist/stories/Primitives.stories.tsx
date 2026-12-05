import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { grownAlchemistData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Grown Alchemist/基础组件", id: "grown-alchemist-primitives", parameters: { brand: "grown-alchemist" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "claims", title: "Claims · 官网自述", defaultOpen: true, content: "Remove makeup, SPF, daily build-up and impurities; 94% natural blended plant actives; rose, aloe vera and willow bark. 未做皮肤或临床测试。" },
  { id: "subscribe", title: "One-time / Subscribe", content: "One-time USD 38.00；Subscribe & Save 15% 显示 USD 32.30。频率、跳过、取消、最终运费和优惠排除未在结账验证。" },
  { id: "returns", title: "Delivery / Returns boundary", content: "Free Delivery over $75 和 Returns 入口可见；完整退货条件、费用、地区与排除项尚未展开核验。" },
]}/> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">ADD TO CART · $38.00</Button><Button variant="outline">200ML</Button><Button variant="ghost">Subscribe & Save $32.30</Button><Button variant="underline">Returns</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索护肤" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="邮箱错误态" defaultValue="invalid" errorMessage="请输入有效邮箱。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">200ML</Badge><Badge tone="neutral">USD $38.00</Badge><Badge tone="sale">Subscribe $32.30</Badge><Badge tone="neutral">B 级 · 容量不同</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("ink"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="UI reference" options={grownAlchemistData.pdpSpecs.swatches} value={value} onChange={setValue} /><p role="note" style={{ fontSize: 12 }}>色值只作界面参考，不是商品颜色 SKU。</p></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">上限不是库存、订阅或购买限制。</p></div>; } };

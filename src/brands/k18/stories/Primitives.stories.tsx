import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { k18Data } from "../data";
import "../brand.css";

const meta: Meta = { title: "K18/基础组件", id: "k18-primitives", parameters: { brand: "k18" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "use", title: "How to use · 4-minute leave-in", defaultOpen: true, content: "Shampoo, do not condition；towel-dry；apply 1–3 pumps；sit 4 minutes；do not rinse；comb and style。Use for 4–6 washes, then as needed." },
  { id: "claims", title: "Science claims · 品牌自述", content: "K18PEPTIDE clinically proven、reverse damage in 4 minutes、restore strength/softness/smoothness/bounce 均为页面文案；本次未复现。" },
  { id: "purchase", title: "Subscribe / Returns", content: "50mL one-time $75；订阅当前 $67.50，角标 Save up to 15%。free returns 为顶部短句；完整条款未展开核验。" },
]}/> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">ADD TO CART · $75.00</Button><Button variant="outline">Full Size · 50mL</Button><Button variant="ghost">Subscribe & save $67.50</Button><Button variant="underline">Shipping & Returns</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索护发" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="邮箱错误态" defaultValue="invalid" errorMessage="请输入有效邮箱。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">Full Size · 50mL</Badge><Badge tone="neutral">USD 75.00</Badge><Badge tone="sale">Subscribe $67.50</Badge><Badge tone="neutral">B 级 · 用法不同</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("black"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="UI reference" options={k18Data.pdpSpecs.swatches} value={value} onChange={setValue} /><p role="note" style={{ fontSize: 12 }}>Lime 仅来自商品媒体参考，不是按钮 token；颜色不是发色 SKU。</p></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">上限不是库存、订阅或购买限制。</p></div>; } };

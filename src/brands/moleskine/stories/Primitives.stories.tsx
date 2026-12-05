import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { moleskineData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Moleskine/基础组件", id: "moleskine-primitives", parameters: { brand: "moleskine" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "spec", title: "Specifications · SAPPHIRE Large Dotted", defaultOpen: true, content: "Hard cover, rounded corners, elastic closure, ribbon bookmark, expandable pocket; ivory 70 g/m² acid-free paper. 当前 PDP 未明示页数和装订结构。" },
  { id: "return", title: "Returns · 14-day process", content: "收货后 14 天内联系 Customer Care 并取得授权；授权后 14 天内收到；退款在 14 天内处理；退货运费不退。" },
  { id: "warranty", title: "Commercial warranty", content: "EU 24 个月、Extra-EU 12 个月；需购买凭证，维修或替换由品牌决定；磨损、误用和未授权改造排除。" },
]}/> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Add to bag · $26.00</Button><Button variant="outline">Large · Dotted</Button><Button variant="ghost">Sold Out · Notify me</Button><Button variant="underline">Return policy</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 420, display: "grid", gap: 16 }}><Input label="搜索笔记本" placeholder="仅本地演示" helperText="未向官网提交任何搜索词。" /><Input label="邮箱校验错误态" defaultValue="invalid" errorMessage="请输入有效邮箱。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">Sapphire Blue</Badge><Badge tone="neutral">Large · Dotted</Badge><Badge tone="sale">USD 26.00</Badge><Badge tone="neutral">C 级 · 不换汇</Badge></div> };
export const ColorSwatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value, setValue] = useState("sapphire-blue"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="Color" options={moleskineData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">本地组件上限不是库存或订购限制。</p></div>; } };

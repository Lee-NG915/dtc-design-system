import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { tonalData } from "../data";

const meta: Meta = { title: "Tonal/基础组件", id: "tonal-primitives", parameters: { brand: "tonal" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "membership", title: "Membership", defaultOpen: true, content: "$59.95/月 + 税，12 个月初始承诺；多数功能需要有效会员。" },
  { id: "installation", title: "Delivery & installation", content: "安装 $295 起，通常 2–4 周；需墙面兼容和地址确认。" },
  { id: "returns", title: "Returns & trial", content: "发布前链接完整退货条款，不用入口标题代替具体承诺。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Shop Tonal 2</Button><Button variant="outline">Book a demo</Button><Button variant="ghost">Explore Membership</Button><Button variant="underline">Installation requirements</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="安装空间评估" placeholder="ZIP / Postal Code" helperText="用于确认配送与墙面安装可用性。" /><Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效地址或邮箱。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="sale">Save $1,200</Badge><Badge tone="inverse">250 lb digital weight</Badge><Badge tone="neutral">12-month commitment</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("black"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="外观" options={tonalData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

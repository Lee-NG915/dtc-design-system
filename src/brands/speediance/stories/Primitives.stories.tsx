import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { speedianceData } from "../data";

const meta: Meta = { title: "Speediance/基础组件", id: "speediance-primitives", parameters: { brand: "speediance" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "care", title: "Speediance Care", defaultOpen: true, content: "Care 是独立可选服务，不与 Core / Studio / Station 套餐混写。" },
  { id: "delivery", title: "Threshold Delivery", content: "标准大件免运费不含入户、上楼、拆包、组装或包装移除。" },
  { id: "returns", title: "30 天与 RMA", content: "退货需 30 天内申请、RMA、原包装与完整附件；费用依政策原因判定。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="accent">Add to Cart</Button><Button variant="solid">Compare Packages</Button><Button variant="outline">Find a Store</Button><Button variant="underline">Shipping Policy</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="配送范围" placeholder="ZIP / Postal Code" helperText="用于确认大件配送与可选服务范围。" /><Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效地址或邮箱。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="sale">$610 Off</Badge><Badge tone="inverse">30-Day Home Trial</Badge><Badge tone="neutral">Threshold Delivery</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("black"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="外观" options={speedianceData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

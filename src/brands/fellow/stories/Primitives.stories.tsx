import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { fellowData } from "../data";

const meta: Meta = { title: "Fellow/基础组件", id: "fellow-primitives", parameters: { brand: "fellow" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "range", title: "冲煮范围与调节", defaultOpen: true, content: "Opus 2 支持 espresso 至 cold brew；48mm 锥刀与无级侧拨盘是官方规格，不代表本研究做了研磨质量测试。" },
  { id: "cups", title: "接粉杯与手柄", content: "100g 冲煮接粉杯；30g 意式接粉杯兼容 54mm 与 58mm 手柄。" },
  { id: "care", title: "清洁维护", content: "官方手册要求先断电；刀盘不可水洗，日常使用时至少每三个月清洁刀盘，木质豆仓盖不可浸水。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Notify Me When Available</Button><Button variant="outline">Compare Grinders</Button><Button variant="ghost">Grind Guide</Button><Button variant="underline">30-day returns</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="到货通知邮箱" placeholder="Email Address" helperText="仅组件演示，不提交订阅或个人资料。" /><Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="neutral">Sold out · 2026-12-04</Badge><Badge tone="inverse">48mm conical</Badge><Badge tone="sale">Bundle + Save</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("black"); return <div style={{ maxWidth: 420 }}><SwatchSelector label="Color · 本次均缺货" options={fellowData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

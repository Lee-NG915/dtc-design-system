import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { aceAndTateData } from "../data";

const meta: Meta = { title: "Ace & Tate/基础组件", id: "ace-and-tate-primitives", parameters: { brand: "ace-and-tate" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "fit", title: "49–20–150 · Medium", defaultOpen: true, content: "49mm 镜片宽、20mm 鼻梁、150mm 镜腿、136mm 镜框宽；与尺寸指南一起读，不用脸型标签代替毫米数据。" },
  { id: "lenses", title: "Essential / Premium / Supreme", content: "Essential 免费；Premium +€70，±4.00 以上必需；Supreme +€100，±6.00 以上必需。以当前页面规则为准。" },
  { id: "prescription", title: "处方何时提交", content: "公开配置器明确写：结账时询问，也可购买后补交。本故事不收集或保存处方。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Select lenses and buy</Button><Button variant="outline">Check your size</Button><Button variant="ghost">Book an eye test</Button><Button variant="underline">Shipping & returns</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="品牌资讯邮箱" placeholder="Enter your email address" helperText="沿用公开登录/订阅的邮箱入口；此故事不发送数据。" /><Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效邮箱；不要在此输入处方或视力信息。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">30-day returns</Badge><Badge tone="neutral">Essential free</Badge><Badge tone="sale">50% extra frame · conditions apply</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("americano"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color · schematic" options={aceAndTateData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

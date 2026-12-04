import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { warbyParkerData } from "../data";

const meta: Meta = { title: "Warby Parker/基础组件", id: "warby-parker-primitives", parameters: { brand: "warby-parker" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "fit", title: "Medium · 48–20–140", defaultOpen: true, content: "官方索引列出 48mm 镜片宽、20mm 鼻梁、140mm 镜腿与 132mm 镜框宽；通过 width guide 复核其他宽度。" },
  { id: "vto", title: "App Virtual Try-On", content: "官方索引写 App 内 3D 试戴与 personalized fit recommendations；本次未打开相机、未上传人脸。" },
  { id: "service", title: "配送、退换与刮花镜片", content: "品牌级官方 Percey 索引写 free shipping、30 天退换和处方镜片六个月刮花替换；当前所选 SKU 时效与完整镜框保修未验证。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Select lenses · abstract</Button><Button variant="outline">Check Medium width</Button><Button variant="ghost">App Virtual Try-On</Button><Button variant="underline">30-day returns context</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="组件演示邮箱" placeholder="Enter your email address" helperText="不连接真实账户，不保存输入；不要填写处方或视力数据。" /><Input label="校验错误态" defaultValue="invalid" errorMessage="请输入有效邮箱；真实官网当前未直采。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">Official index</Badge><Badge tone="neutral">Medium · 48–20–140</Badge><Badge tone="sale">Live PDP unverified</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("striped-sassafras"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color · schematic" options={warbyParkerData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

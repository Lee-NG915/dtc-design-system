import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { parachuteData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Parachute/基础组件", id: "parachute-primitives", parameters: { brand: "parachute" } };
export default meta;
export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "included", title: "套装与材质", defaultOpen: true, content: "1 Fitted、1 Top、1 Pillowcase Set；100% long-staple Egyptian cotton，葡萄牙制造。" },
  { id: "size", title: "Queen 尺寸", content: "Fitted 60\" × 80\" × 16\"；Standard Pillowcases 20\" × 26.5\"；Top Sheet 尺寸未在本次表中出现。" },
  { id: "returns", title: "60 天退货", content: "邮寄和 Happy Returns Bar 收费 $8；门店或 store credit 可免费；Final Sale 不适用。" },
]} /> };
export const ButtonMatrix: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Add to bag · $269</Button><Button variant="outline">Queen · Back Envelope</Button><Button variant="ghost">Find the Right Fit</Button><Button variant="underline">60 天退货条款</Button></div> };
export const InputStates: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="Cozy updates" placeholder="Enter email" helperText="4px 圆角 + 44px 高度；正文 Token 治理为至少 16px。" /><Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" /></div> };
export const BadgeTones: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="inverse">CRISP</Badge><Badge tone="neutral">OEKO-TEX®</Badge><Badge tone="sale">Side Open · Sold out</Badge></div> };
export const ColorSwatches: StoryObj = { name: "面料色卡 SwatchSelector", render: () => { const [value, setValue] = useState("white"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color · White 样本" options={parachuteData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value, setValue] = useState(1); return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />; } };

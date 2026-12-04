import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { baratzaData } from "../data";

const meta: Meta = { title: "Baratza/基础组件", id: "baratza-primitives", parameters: { brand: "baratza" } };
export default meta;

export const AccordionRows: StoryObj = { name: "折叠面板 Accordion", render: () => <Accordion items={[
  { id: "range", title: "研磨档位", defaultOpen: true, content: "1–20 为意式高分辨率区间；21–40 用于 filter、French press 与 cold brew，粗磨区间每档变化更大。" },
  { id: "cleaning", title: "Quick-Release 清洁", content: "先断电；豆仓、豆仓盖、接粉杯与接粉仓可用温肥皂水手洗并晾干，环形刀盘不可水洗。" },
  { id: "support", title: "退换与保修", content: "30 天合格退货需 Baratza USA 直购、全新原包装和官方退货标签；一年有限保修不包含清洁不足与正常磨损。" },
]} /> };
export const Buttons: StoryObj = { name: "按钮 Button", render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Button variant="solid">Add to cart · $159.96</Button><Button variant="outline">Compare grinders</Button><Button variant="ghost">Grinder Finder</Button><Button variant="underline">Warranty and repairs</Button></div> };
export const Inputs: StoryObj = { name: "输入框 Input", render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}><Input label="账户邮箱" placeholder="Email Address" helperText="只演示公开登录入口，不提交信息。" /><Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" /></div> };
export const Badges: StoryObj = { name: "标签徽章 Badge", render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Badge tone="sale">20% off · snapshot</Badge><Badge tone="inverse">40mm M2</Badge><Badge tone="neutral">White InStock</Badge></div> };
export const Swatches: StoryObj = { name: "颜色色卡 SwatchSelector", render: () => { const [value,setValue]=useState("white"); return <div style={{ maxWidth: 380 }}><SwatchSelector label="COLOR" options={baratzaData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>; } };
export const Quantity: StoryObj = { name: "数量步进器 QuantityStepper", render: () => { const [value,setValue]=useState(1); return <QuantityStepper value={value} min={1} max={2} onChange={setValue} />; } };

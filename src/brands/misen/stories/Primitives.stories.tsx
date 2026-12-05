import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { misenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Misen/基础组件", id: "misen-primitives", parameters: { brand: "misen" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "features", title: "Features · 官网自述", defaultOpen: true, content: "AICHI ACUTO440 Japanese steel；58±2 HRC；8 英寸 hybrid blade；rounded spine and bolster。没有本研究实物性能测试。" },
    { id: "care", title: "Use & Care · 正文未采集", content: "品牌耐锈实验文案提到 50 天浸水与最多 100 次洗碗机循环；不能据此生成机洗、磨刀或去渍护理建议。" },
    { id: "warranty", title: "Warranty · 只有短句", content: "Lifetime Warranty Against Defects。保障范围、排除、证明、补救、费用与地区限制均未验证。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button · 对比度治理",
  render: () => <div style={{ display: "grid", gap: 12 }}><div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">ADD TO CART · ¥15,225</Button>
    <Button variant="outline">Color · Blue</Button>
    <Button variant="ghost">Use &amp; Care 待验证</Button>
    <Button variant="underline">Warranty 短句 ≠ 全文</Button>
  </div><p role="note">原站 16px 白字 / #1585EE 为 3.74:1；本地黑字 / 蓝底为 5.62:1，属于治理而非原站实测。</p></div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="搜索 Shop All" placeholder="仅本地演示" helperText="2px 来自控件样本并抽象到主题；未提交任何数据。" />
    <Input label="校验错误态" defaultValue="invalid-input" errorMessage="请输入有效内容。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Blue · 库存未验证</Badge>
    <Badge tone="neutral">4.9 · 453 visible reviews</Badge>
    <Badge tone="sale">25% Off · JPY snapshot</Badge>
    <Badge tone="neutral">Lifetime Warranty Against Defects · 短句</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("blue");
    return <div style={{ maxWidth: 420 }}><SwatchSelector label="Color" options={misenData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <div><QuantityStepper value={value} min={1} onChange={setValue} /><p role="note">本地交互演示；组件上限不是库存或购买限制证据。</p></div>;
  },
};

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { wildOneData } from "../data";

const meta: Meta = { title: "Wild One/基础组件", id: "wild-one-primitives", parameters: { brand: "wild-one" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "size", title: "Size Chart", defaultOpen: true, content: "Small：1.27cm 宽、1.3m / 0.914m 两种连接；Standard：1.91cm 宽、1.68m / 0.991m。官方建议介于尺码之间时选大一号。" },
    { id: "material", title: "Product Details & Care", content: "Flex-poly 涂层尼龙带、锌合金双头钩、涂层碳钢 D 环；温和肥皂与温水手洗，毛巾擦干或自然晾干。营销中的 pull-tolerance 不等于本次实测。" },
    { id: "returns", title: "Shipping & Returns", content: "30 天内未使用商品可退换；仅可室内试穿。40%+ 折扣和个性化商品 final sale；未购买 Shipping Protection 时退货标签费用从退款扣除。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Add to Cart · $38.40</Button>
    <Button variant="outline">查看 Size Chart</Button>
    <Button variant="ghost">切换颜色</Button>
    <Button variant="underline">30 天退换条件</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="补货通知邮箱" placeholder="输入电子邮件地址" helperText="30px 胶囊几何；治理后 48px 输入高度，不保存真实输入。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Oxford / Standard · InStock</Badge>
    <Badge tone="neutral">4.5 · 324 · Schema matched</Badge>
    <Badge tone="sale">20% Off · 2026-12-04</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("oxford");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={wildOneData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />;
  },
};

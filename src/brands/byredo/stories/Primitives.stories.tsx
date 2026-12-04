import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { byredoData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Byredo/基础组件", id: "byredo-primitives", parameters: { brand: "byredo" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "description", title: "官方描述与香调", defaultOpen: true, content: "这里只承载官网描述与香调层级，不写成实物香气或留香实测。" },
    { id: "sample", title: "Try it first", content: "当前 PDP 写明正装购买随附 2ml sample；试用装不等于开封正装可退。" },
    { id: "returns", title: "30 天退货条件", content: "送达后 30 天、未使用、原包装，并保留密封和定制商品例外。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Add to cart — US$235</Button>
    <Button variant="outline">Try it first · 2ml</Button>
    <Button variant="ghost">选择 50ml</Button>
    <Button variant="underline">查看完整退货政策</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="品牌资讯邮箱" placeholder="输入电子邮件地址" helperText="仅组件演示，不提交或保存任何信息。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Eau de parfum</Badge>
    <Badge tone="neutral">50ml · US$235</Badge>
    <Badge tone="sale">2026-12-04 US snapshot</Badge>
  </div>,
};

export const FormatSwatches: StoryObj = {
  name: "规格色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("edp-50");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="当前规格（抽象色标，非香味判断）" options={byredoData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} onChange={setValue} />;
  },
};

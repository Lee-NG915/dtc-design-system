import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { awayData } from "../data";

const meta: Meta = { title: "Away/基础组件", id: "away-primitives", parameters: { brand: "away" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "size", title: "尺寸与航空适配", defaultOpen: true, content: "核对包含轮子和把手的外部尺寸、重量与容量，再查所乘航空公司的限制。" },
    { id: "model", title: "Classic 与 Flex", content: "Classic 为 $275 标准款快照；Flex 为 $325 可扩展款快照。两者不作为同一型号比较。" },
    { id: "care", title: "试用与保修", content: "官网首页提供 100 天退换和 LifetimeCare™ 入口，具体范围以当前政策为准。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">加入购物袋 · $275</Button>
    <Button variant="outline">核对尺寸与容量</Button>
    <Button variant="ghost">切换配色</Button>
    <Button variant="underline">100 天退换</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="旅行资讯邮箱" placeholder="输入电子邮件地址" helperText="80px 胶囊 + 56px 触控高度，对应官网订阅表单。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">LifetimeCare™</Badge>
    <Badge tone="neutral">100-day returns</Badge>
    <Badge tone="sale">December sample</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("jet-black");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={awayData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />;
  },
};

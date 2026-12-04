import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { bangOlufsenData } from "../data";

const meta: Meta = { title: "Bang & Olufsen/基础组件", id: "bang-olufsen-primitives", parameters: { brand: "bang-olufsen" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "sound", title: "Dolby Atmos & 40mm 定制钛单元", defaultOpen: true, content: "针对杜比全景声优化空间声场，支持头部追踪与自适应主动降噪。" },
    { id: "longevity", title: "模块化可替换设计", content: "电池、耳垫、头梁与玻璃面板等核心组件支持官方替换维护，践行长期主义工艺。" },
    { id: "delivery", title: "尊享配送与 30 天退换", content: "提供免费保价配送与全球官方门店试听预约服务。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">Shop · From $2,200</Button>
    <Button variant="outline">Book a listening session</Button>
    <Button variant="ghost">Explore finishes</Button>
    <Button variant="underline">Scroll to discover</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="The House of Bang & Olufsen 通讯" placeholder="Enter your email address" helperText="暖炭黑底线强调 + 3px 微圆角，配合 40px 胶囊订阅按钮。" />
    <Input label="校验错误态" defaultValue="invalid" errorMessage="Please enter a valid email address." />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Dolby Atmos</Badge>
    <Badge tone="neutral">Iconic Since 1925</Badge>
    <Badge tone="sale">Flagship</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "饰面色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("infinite-black");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Finish" options={bangOlufsenData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={3} onChange={setValue} />;
  },
};

import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, Badge, Button, Input, QuantityStepper, SwatchSelector } from "../../../components/primitives";
import { nothingData } from "../data";

const meta: Meta = { title: "Nothing/基础组件", id: "nothing-primitives", parameters: { brand: "nothing" } };
export default meta;

export const AccordionRows: StoryObj = {
  name: "折叠面板 Accordion",
  render: () => <Accordion items={[
    { id: "acoustic", title: "三单体驱动架构", defaultOpen: true, content: "40mm 低音动圈 + 精准人声动圈 + XMEMS 高音单体，支持最高 24bit/192kHz USB-C 无损播放。" },
    { id: "anc", title: "10 麦克风主动降噪", content: "最高 46dB 降噪深度，搭配 8mm 硅胶声学密封壁与自适应通透模式。" },
    { id: "box", title: "盒装内容物与质保", content: "Headphone (1) Pro 耳机本体、TPU 内衬硬壳收纳盒、USB-C 音频/充电线与说明文件。" },
  ]} />,
};

export const ButtonMatrix: StoryObj = {
  name: "按钮 Button",
  render: () => <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <Button variant="solid">加入购物袋 · $399</Button>
    <Button variant="outline">查看完整规格</Button>
    <Button variant="ghost">切换配色</Button>
    <Button variant="underline">UNIDAYS 学生优惠</Button>
  </div>,
};

export const InputStates: StoryObj = {
  name: "输入框 Input",
  render: () => <div style={{ maxWidth: 400, display: "grid", gap: 16 }}>
    <Input label="新品候补邮箱" placeholder="输入电子邮件地址" helperText="4px 微圆角 + 48px 触控高度，对应官网候补与订阅表单。" />
    <Input label="校验错误态" defaultValue="invalid-email" errorMessage="请输入有效电子邮件地址。" />
  </div>,
};

export const BadgeTones: StoryObj = {
  name: "标签徽章 Badge",
  render: () => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Badge tone="inverse">Tri-Driver Studio</Badge>
    <Badge tone="neutral">46dB ANC</Badge>
    <Badge tone="sale">UNIDAYS</Badge>
  </div>,
};

export const ColorSwatches: StoryObj = {
  name: "颜色色卡 SwatchSelector",
  render: () => {
    const [value, setValue] = useState("white");
    return <div style={{ maxWidth: 380 }}><SwatchSelector label="Color" options={nothingData.pdpSpecs.swatches} value={value} onChange={setValue} /></div>;
  },
};

export const Quantity: StoryObj = {
  name: "数量步进器 QuantityStepper",
  render: () => {
    const [value, setValue] = useState(1);
    return <QuantityStepper value={value} min={1} max={5} onChange={setValue} />;
  },
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Fellow/基础规范", id: "fellow-foundations", parameters: { brand: "fellow", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Fellow Ink", hex: "#1E1E1F" },
  { name: "Soft Grey", hex: "#F5F5F5" }, { name: "Warm Cream", hex: "#F6EDE0" },
  { name: "Holiday Red", hex: "#8A110D" }, { name: "Fixed CTA Brown", hex: "#373330" },
  { name: "Governed Muted", hex: "#555555" }, { name: "Hairline", hex: "#D0CFCB" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Fellow"
    subtitle="设计导向咖啡器具 · Opus 2 全冲煮工作流与缺货通知样本"
    metaTags={["Shopify", "Opus 2 $199.95 · Sold out", "Fellow Solar + Sohne", "1000px Pill"]}
    accentBg="#1E1E1F" accentInk="#FFFFFF"
    specimenFontFamily='"Fellow Solar", Georgia, serif'
    fontFamiliesLabel="Fellow Solar · Sohne" fontWeightsLabel="实测字重 400 · 500"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页内容 H1", size: "40px", weight: 500, lineHeight: "44px", letterSpacing: "normal", fontFamily: '"Fellow Solar", Georgia, serif', sample: "Introducing the Mixology Set" },
      { label: "PDP H1", size: "32px", weight: 400, lineHeight: "35.2px", letterSpacing: "normal", fontFamily: "Sohne, Arial, sans-serif", sample: "Opus 2 Conical Burr Grinder" },
      { label: "内容区 H2", size: "24px", weight: 400, lineHeight: "28.8px", letterSpacing: "normal", fontFamily: '"Fellow Solar", Georgia, serif', sample: "Take a closer look" },
      { label: "控件与正文", size: "14px", weight: 400, lineHeight: "19.6px", letterSpacing: "0.7px", fontFamily: "Sohne, Arial, sans-serif", sample: "Notify Me When Available" },
    ]}
    radii={[{ label: "主按钮与输入", value: "1000px" }, { label: "色卡", value: "50%" }, { label: "商品卡与缺货标签", value: "0px" }]}
    spacings={[{ label: "实测顶栏", px: 80 }, { label: "主按钮", px: 48 }, { label: "移动固定通知条", px: 52 }, { label: "输入框", px: 48 }]}
  />,
};

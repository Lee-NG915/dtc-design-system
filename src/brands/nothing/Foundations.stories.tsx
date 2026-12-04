import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = {
  title: "Nothing/基础规范",
  id: "nothing-foundations",
  parameters: { brand: "nothing", board: true, layout: "fullscreen" },
};
export default meta;

const palette = [
  { name: "Storefront Canvas", hex: "#F4F4F4" },
  { name: "Pure Surface", hex: "#FFFFFF" },
  { name: "Obsidian Ink", hex: "#040404" },
  { name: "PDP Dark Stage", hex: "#181818" },
  { name: "Input Charcoal", hex: "#3C3C3C" },
  { name: "Muted Label", hex: "#595A5A" },
  { name: "Hairline Border", hex: "#D8D9D9" },
  { name: "Signal Yellow", hex: "#FFC700" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="Nothing"
      subtitle="工业点阵极客消费电子 · 浅灰货架与暗黑旗舰 PDP 双舞台实测"
      metaTags={["Shopify Hydrogen / Oxygen", "Headphone (1) Pro $399", "NType82 + Ndot", "4px / 6px 微圆角"]}
      accentBg="#040404"
      accentInk="#FFFFFF"
      specimenFontFamily='"NType82-Regular", "Space Grotesk", "Helvetica Neue", Arial, sans-serif'
      fontFamiliesLabel="线上实测 6 字族（治理版收敛为 2 开源字族）"
      fontWeightsLabel="核心字重 400 · 等宽点阵装饰标题"
      colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
      typeScale={[
        { label: "首屏主张 (h1)", size: "48px", weight: 400, lineHeight: "48px", letterSpacing: "-0.01em", fontFamily: '"Space Grotesk", sans-serif', sample: "Studio-level precision." },
        { label: "分类点阵标 (h1/plp)", size: "40px", weight: 400, lineHeight: "40px", letterSpacing: "0.04em", fontFamily: '"Space Mono", monospace', sample: "HEADPHONES" },
        { label: "PDP 型号标 (h2)", size: "20px", weight: 700, lineHeight: "24px", letterSpacing: "0.06em", fontFamily: '"Space Mono", monospace', sample: "HEADPHONE ( 1 ) PRO" },
        { label: "正文与操作按钮", size: "16px", weight: 400, lineHeight: "22.4px", fontFamily: '"Inter", sans-serif', sample: "Tri-driver architecture tuned with Metropolis Studios." },
      ]}
      radii={[
        { label: "按钮与输入框", value: "4px" },
        { label: "卡片与悬浮块", value: "6px" },
        { label: "细小辅助控件", value: "2px" },
      ]}
      spacings={[
        { label: "促销通知条", px: 34 },
        { label: "默认按钮高度", px: 40 },
        { label: "输入框 / 大按钮", px: 48 },
        { label: "手风琴行高", px: 52 },
        { label: "悬浮顶栏", px: 64 },
      ]}
    />
  ),
};

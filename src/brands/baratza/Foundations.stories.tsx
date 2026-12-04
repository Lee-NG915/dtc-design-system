import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Baratza/基础规范", id: "baratza-foundations", parameters: { brand: "baratza", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Grinder Ink", hex: "#0A0A0A" },
  { name: "CTA Brown", hex: "#493D3F" }, { name: "Root Brown", hex: "#5A494C" },
  { name: "Warm Porcelain", hex: "#F8F4F0" }, { name: "Offer Red", hex: "#CA0813" },
  { name: "Focus Purple", hex: "#3C0D40" }, { name: "Governed Muted", hex: "#555555" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Baratza"
    subtitle="可维修咖啡磨豆机 · 双段研磨调节与规格驱动购买"
    metaTags={["Salesforce Commerce", "Encore ESP $159.96 sale", "Graphik Compact", "48px Pill CTA"]}
    accentBg="#493D3F" accentInk="#FFFFFF"
    specimenFontFamily='"Graphik Compact Light", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="Graphik Compact · Light · Semibold" fontWeightsLabel="实测字重 300 · 400 · 600"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "展示标题 H2", size: "56px", weight: 300, lineHeight: "72px", letterSpacing: "normal", fontFamily: '"Graphik Compact Light", Arial, sans-serif', sample: "Thoughtful Additions" },
      { label: "PDP / PLP H1", size: "40px", weight: 600, lineHeight: "56px", letterSpacing: "normal", fontFamily: '"Graphik Compact Semibold", Arial, sans-serif', sample: "Encore™ ESP" },
      { label: "商品卡 H3", size: "18px", weight: 600, lineHeight: "26px", letterSpacing: "normal", fontFamily: '"Graphik Compact Semibold", Arial, sans-serif', sample: "Espresso + filter" },
      { label: "政策与规格正文", size: "16px", weight: 400, lineHeight: "24px", letterSpacing: "normal", fontFamily: '"Graphik Compact", Arial, sans-serif', sample: "Quick-Release Burr System" },
    ]}
    radii={[{ label: "加购与 Cookie 按钮", value: "48px" }, { label: "色卡", value: "50%" }, { label: "输入框（治理抽象）", value: "4px" }]}
    spacings={[{ label: "实测顶栏", px: 80 }, { label: "Add to cart", px: 48 }, { label: "输入框", px: 48 }, { label: "轮播箭头", px: 40 }]}
  />,
};

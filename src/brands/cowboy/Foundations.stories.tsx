import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = {
  title: "Cowboy/基础规范",
  id: "cowboy-foundations",
  parameters: { brand: "cowboy", board: true, layout: "fullscreen" },
};
export default meta;

const palette = [
  { name: "Canvas Grey", hex: "#F5F5F5" },
  { name: "Surface White", hex: "#FFFFFF" },
  { name: "Primary Ink", hex: "#1D1D1D" },
  { name: "Soft White", hex: "#F8F8F5" },
  { name: "Subtle Oat", hex: "#EBEAE7" },
  { name: "Muted Grey", hex: "#737373" },
  { name: "Placeholder", hex: "#A3A3A3" },
  { name: "Checkout Border", hex: "#DEDEDE" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="Cowboy"
      subtitle="城市联网电助力 · 六页漏斗、配置器与交付信息接力实测"
      metaTags={["Shopify Hydrogen / Oxygen", "Cruiser €3,299", "SuisseIntl", "8px + Pill"]}
      accentBg="#1D1D1D"
      accentInk="#FFFFFF"
      specimenFontFamily='"SuisseIntl", "Helvetica Neue", Arial, sans-serif'
      fontFamiliesLabel="SuisseIntl · 单一核心字族"
      fontWeightsLabel="实测字重 400 · 500 · 600"
      colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
      typeScale={[
        { label: "首页展区标题 (h3)", size: "36px", weight: 400, lineHeight: "37.8px", letterSpacing: "-0.72px", fontFamily: '"SuisseIntl", sans-serif', sample: "One ride you won't forget" },
        { label: "PDP 核心卖点 (h2)", size: "22px", weight: 400, lineHeight: "23.1px", letterSpacing: "-0.33px", fontFamily: '"SuisseIntl", sans-serif', sample: "AdaptivePower™" },
        { label: "正文与价格信息", size: "16px", weight: 400, lineHeight: "23.5451px", fontFamily: '"SuisseIntl", sans-serif', sample: "Expected delivery · February 2027" },
        { label: "购物车标签 (h2)", size: "12px", weight: 600, lineHeight: "17.6588px", fontFamily: '"SuisseIntl", sans-serif', sample: "YOUR CART" },
      ]}
      radii={[
        { label: "核心按钮与卡片", value: "8px" },
        { label: "徽章与胶囊", value: "9999px" },
        { label: "Checkout 输入框", value: "12px" },
      ]}
      spacings={[
        { label: "小按钮", px: 40 },
        { label: "Checkout 输入框", px: 47 },
        { label: "中按钮", px: 48 },
        { label: "结账主按钮", px: 50 },
        { label: "抽象顶栏", px: 80 },
      ]}
    />
  ),
};

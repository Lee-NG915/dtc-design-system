import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = {
  title: "TENWAYS/基础规范",
  id: "tenways-foundations",
  parameters: { brand: "tenways", board: true, layout: "fullscreen" },
};
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Primary Black", hex: "#000000" },
  { name: "Deep Navy", hex: "#15182A" },
  { name: "Action Blue", hex: "#3377FF" },
  { name: "Checkout Link", hex: "#1878B9" },
  { name: "Soft Blue", hex: "#F4F8FC" },
  { name: "Subtle Grey", hex: "#F8F8F8" },
  { name: "Body Muted", hex: "#4D4D4D" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="TENWAYS"
      subtitle="多场景城市电助力 · 六页漏斗、对比页、赠品与政策链路实测"
      metaTags={["Shopify Theme", "CGO600 Pro $1,599", "Plus Jakarta Sans", "24px + 12px"]}
      accentBg="#3377FF"
      accentInk="#FFFFFF"
      specimenFontFamily='"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif'
      fontFamiliesLabel="Plus Jakarta Sans · 核心字族"
      fontWeightsLabel="实测字重 400 · 600 · 700 · 800"
      colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
      typeScale={[
        { label: "PDP 主标题 (h1)", size: "40px", weight: 400, lineHeight: "52px", letterSpacing: "0.6px", fontFamily: '"Plus Jakarta Sans", sans-serif', sample: "TENWAYS CGO600 Pro" },
        { label: "首页展区标题 (h2)", size: "40px", weight: 700, lineHeight: "46px", letterSpacing: "-0.8px", fontFamily: '"Plus Jakarta Sans", sans-serif', sample: "Professional Reviews" },
        { label: "订阅区标题 (h2)", size: "36px", weight: 700, lineHeight: "48px", letterSpacing: "0.6px", fontFamily: '"Plus Jakarta Sans", sans-serif', sample: "Sign up for the latest" },
        { label: "正文与顶部承诺", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"Plus Jakarta Sans", sans-serif', sample: "Free Shipping • 14-Day Test Ride" },
      ]}
      radii={[
        { label: "主按钮与徽章", value: "24px" },
        { label: "抽象卡片", value: "8px" },
        { label: "Checkout 输入框", value: "12px" },
      ]}
      spacings={[
        { label: "小按钮", px: 40 },
        { label: "Checkout 输入框", px: 47 },
        { label: "中按钮", px: 48 },
        { label: "结账主按钮", px: 50 },
        { label: "抽象顶栏", px: 72 },
      ]}
    />
  ),
};

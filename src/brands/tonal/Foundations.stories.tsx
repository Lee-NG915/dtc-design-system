import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Tonal/基础规范", id: "tonal-foundations", parameters: { brand: "tonal", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Strength Ink", hex: "#1C1C1A" },
  { name: "Warm Cream", hex: "#F8F0E6" }, { name: "Soft Neutral", hex: "#F4F4F4" },
  { name: "Soft Lemon", hex: "#F9F9E4" }, { name: "Promo Mint", hex: "#80FFBA" },
  { name: "Body Muted", hex: "#353534" }, { name: "Checkout Border", hex: "#DEDEDE" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Tonal"
    subtitle="墙面智能力量站 · 配件、会员、安装与交付链路实测"
    metaTags={["Shopify", "Tonal 2 $3,095", "GT America + GT Extended", "10px + Pill"]}
    accentBg="#1C1C1A" accentInk="#FFFFFF"
    specimenFontFamily='"GT Extended", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="GT America · GT Extended" fontWeightsLabel="实测核心字重 400 · 500"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页展示标题 (h1)", size: "72px", weight: 500, lineHeight: "72px", letterSpacing: "-2.88px", fontFamily: '"GT Extended", sans-serif', sample: "Strength builds lives." },
      { label: "PDP 主标题 (h1)", size: "56px", weight: 500, lineHeight: "61.6px", letterSpacing: "-2.24px", fontFamily: '"GT Extended", sans-serif', sample: "Tonal 2" },
      { label: "PDP 卖点标题 (h2)", size: "44px", weight: 500, lineHeight: "48.4px", letterSpacing: "-1.76px", fontFamily: '"GT Extended", sans-serif', sample: "Your strength journey." },
      { label: "设备规格正文", size: "24px", weight: 500, lineHeight: "26.4px", letterSpacing: "-0.48px", fontFamily: '"GT America", sans-serif', sample: "Tonal 2 Strength Training System" },
    ]}
    radii={[{ label: "按钮与卡片", value: "10px" }, { label: "输入与 Checkout", value: "12px" }, { label: "徽章与胶囊", value: "9999px" }]}
    spacings={[{ label: "小按钮", px: 40 }, { label: "Checkout 输入框", px: 47 }, { label: "中按钮", px: 48 }, { label: "主按钮", px: 52 }, { label: "实测顶栏", px: 76 }]}
  />,
};

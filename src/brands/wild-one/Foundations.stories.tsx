import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Wild One/基础规范", id: "wild-one-foundations", parameters: { brand: "wild-one", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Wild Ink", hex: "#000000" },
  { name: "Soft Lavender", hex: "#E7E5FF" }, { name: "Oxford Blue", hex: "#B8D6FF" },
  { name: "Cocoa", hex: "#975740" }, { name: "Holiday Yellow", hex: "#D1CA7C" },
  { name: "Observed Sale Orange", hex: "#FC4C02" }, { name: "Governed Sale Text", hex: "#A93600" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Wild One"
    subtitle="设计型宠物出行 · 防水牵引绳的尺码、变体与护理决策"
    metaTags={["Shopify + Okendo", "Oxford / Standard $38.40", "Modern Era + Roboto Serif", "30px Pill CTA"]}
    accentBg="#000000" accentInk="#FFFFFF"
    specimenFontFamily='"Roboto Serif", Georgia, serif'
    fontFamiliesLabel="Modern Era · Roboto Serif" fontWeightsLabel="实测核心字重 300 · 400 · 500 · 700"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页促销标题 (h2)", size: "63.36px", weight: 500, lineHeight: "63.36px", letterSpacing: "normal", fontFamily: '"Modern Era", Arial, sans-serif', sample: "Holiday Gift Sale" },
      { label: "PLP 分类 (h1)", size: "40px", weight: 500, lineHeight: "52px", letterSpacing: "normal", fontFamily: '"Modern Era", Arial, sans-serif', sample: "Dog Leashes" },
      { label: "PDP 主标题 (h1)", size: "36px", weight: 300, lineHeight: "43.2px", letterSpacing: "-0.72px", fontFamily: '"Roboto Serif", Georgia, serif', sample: "Waterproof Dog Leash" },
      { label: "正文与控件", size: "16px", weight: 400, lineHeight: "28.8px", letterSpacing: "normal", fontFamily: '"Modern Era", Arial, sans-serif', sample: "Standard · 1.68m / 0.991m" },
    ]}
    radii={[{ label: "主按钮与输入框", value: "30px" }, { label: "颜色选择器", value: "50%" }, { label: "商品卡片", value: "0px" }]}
    spacings={[{ label: "PDP 主按钮", px: 50 }, { label: "搜索输入框（实测）", px: 45 }, { label: "色卡", px: 40 }, { label: "治理后小按钮", px: 44 }]}
  />,
};

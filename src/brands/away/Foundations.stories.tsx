import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Away/基础规范", id: "away-foundations", parameters: { brand: "away", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Shell Grey", hex: "#F2F0EF" },
  { name: "Travel Ink", hex: "#111111" },
  { name: "Sale Merlot", hex: "#721D34" },
  { name: "Promo Red", hex: "#D31B3B" },
  { name: "Governed Muted", hex: "#5C5C5C" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Away"
    subtitle="编辑式旅行视觉 · Lyon 衬线主张与 Graphik 高效购物组件"
    metaTags={["Shopify Theme", "The Carry-On $275", "Lyon Display + Graphik", "80px 胶囊按钮"]}
    accentBg="#721D34"
    accentInk="#FFFFFF"
    specimenFontFamily='"Lyon Display", Georgia, serif'
    fontFamiliesLabel="Lyon Display · Graphik · Replica Mono"
    fontWeightsLabel="主标题 400 · 商品操作 500"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页 Hero (h1)", size: "56px", weight: 400, lineHeight: "61.6px", letterSpacing: "-2.24px", fontFamily: '"Lyon Display", Georgia, serif', sample: "Built for modern travel" },
      { label: "PLP 分类 (h1)", size: "56px", weight: 400, lineHeight: "56px", letterSpacing: "-2.24px", fontFamily: '"Graphik", Arial, sans-serif', sample: "Carry-On Luggage" },
      { label: "内容区标题 (h2)", size: "32px", weight: 400, lineHeight: "38.4px", letterSpacing: "-0.64px", fontFamily: '"Graphik", Arial, sans-serif', sample: "Designed for the journey ahead." },
      { label: "正文与控件", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"Graphik", Arial, sans-serif', sample: "100-day returns · LifetimeCare™ Coverage" },
    ]}
    radii={[{ label: "主按钮与输入框", value: "80px" }, { label: "颜色选择器", value: "50%" }, { label: "促销小标签", value: "0px" }]}
    spacings={[{ label: "导航搜索行", px: 57 }, { label: "Hero 主按钮", px: 50 }, { label: "邮件输入框", px: 56 }, { label: "抽象顶栏", px: 57 }]}
  />,
};

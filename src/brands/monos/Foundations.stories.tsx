import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Monos/基础规范", id: "monos-foundations", parameters: { brand: "monos", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Product Grey", hex: "#F7F7F7" },
  { name: "Light Sand", hex: "#F9F5F0" },
  { name: "Light Blue", hex: "#ECF5F7" },
  { name: "Cabin Ink", hex: "#4D4D4D" },
  { name: "Desert Taupe", hex: "#C7B9AD" },
  { name: "Governed Muted", hex: "#646464" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Monos"
    subtitle="克制旅行器材目录 · Cabin 几何标题、Vollkorn 正文与对比表"
    metaTags={["Shopify Theme", "Carry-On $234 促销样本", "Cabin + Vollkorn", "0px 直角 / 圆形色卡"]}
    accentBg="#4D4D4D"
    accentInk="#FFFFFF"
    specimenFontFamily='"Cabin", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="Cabin · Vollkorn · Vollkorn SC"
    fontWeightsLabel="标题 500 / 700 · 正文 400"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "PLP 分类 (h1)", size: "36px", weight: 500, lineHeight: "39.6px", letterSpacing: "0.72px", fontFamily: '"Cabin", Arial, sans-serif', sample: "Carry-On Luggage" },
      { label: "系列卡片 (h2)", size: "24px", weight: 500, lineHeight: "33.3px", letterSpacing: "0.48px", fontFamily: '"Cabin", Arial, sans-serif', sample: "Classic · Hybrid · Expandable" },
      { label: "正文与政策", size: "14px", weight: 400, lineHeight: "22.4px", fontFamily: '"Vollkorn", Georgia, serif', sample: "100 days to try. Limited lifetime warranty." },
      { label: "导航与大写 CTA", size: "12px", weight: 700, lineHeight: "18px", letterSpacing: "2.4px", fontFamily: '"Cabin", Arial, sans-serif', sample: "COMPARE LUGGAGE" },
    ]}
    radii={[{ label: "主按钮与卡片", value: "0px" }, { label: "搜索输入框", value: "2px" }, { label: "颜色色卡", value: "50%" }]}
    spacings={[{ label: "导航折叠行", px: 61 }, { label: "小按钮", px: 39 }, { label: "治理后输入框", px: 48 }, { label: "购物车 CTA", px: 62 }]}
  />,
};

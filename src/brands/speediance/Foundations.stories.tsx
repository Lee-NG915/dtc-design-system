import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Speediance/基础规范", id: "speediance-foundations", parameters: { brand: "speediance", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Gym Ink", hex: "#0E0F12" },
  { name: "Warm White", hex: "#F9F7F4" }, { name: "Dark Surface", hex: "#171719" },
  { name: "Action Blue", hex: "#60B3F9" }, { name: "CTA Orange", hex: "#F35B3D" },
  { name: "Muted Grey", hex: "#9A9999" }, { name: "Checkout Border", hex: "#DEDEDE" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => <DesignSystemBoard
    brandName="Speediance"
    subtitle="落地式智能力量站 · 套餐、Care、赠品与大件配送边界实测"
    metaTags={["Shopify", "GM3 Core $3,489", "Helvetica Now Var", "20px + 50px Pill"]}
    accentBg="#0E0F12" accentInk="#F9F7F4"
    specimenFontFamily='"Helvetica Now Var", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="Helvetica Now Var · 单一可变字族" fontWeightsLabel="实测字重 400 · 500 · 600 · 700"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页主张 (h2)", size: "48px", weight: 600, lineHeight: "57.6px", letterSpacing: "0.48px", fontFamily: '"Helvetica Now Var", sans-serif', sample: "Gym Monster Ultra" },
      { label: "PDP 主标题 (h1)", size: "36px", weight: 700, lineHeight: "43.2px", letterSpacing: "0.36px", fontFamily: '"Helvetica Now Var", sans-serif', sample: "Speediance Gym Monster 3" },
      { label: "PDP 展区标题 (h2)", size: "44px", weight: 700, lineHeight: "52.8px", fontFamily: '"Helvetica Now Var", sans-serif', sample: "One Machine. Every Way to Train." },
      { label: "公告与服务正文", size: "14px", weight: 500, lineHeight: "16.8px", fontFamily: '"Helvetica Now Var", sans-serif', sample: "Free Shipping · 30-Day Home Trial" },
    ]}
    radii={[{ label: "PDP 卡片", value: "20px" }, { label: "首页 CTA", value: "50px" }, { label: "订阅输入与徽章", value: "100px" }]}
    spacings={[{ label: "小按钮", px: 44 }, { label: "Checkout 输入框", px: 47 }, { label: "中按钮", px: 50 }, { label: "首页 CTA", px: 55 }, { label: "抽象顶栏", px: 80 }]}
  />,
};

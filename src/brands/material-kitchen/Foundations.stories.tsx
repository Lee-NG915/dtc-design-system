import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Material Kitchen/基础规范", id: "material-kitchen-foundations", parameters: { brand: "material-kitchen", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas · observed body", hex: "#FDFCEE" },
  { name: "Material Ink · observed", hex: "#1D322D" },
  { name: "Accent · observed :root", hex: "#F9E9C8" },
  { name: "PDP Button Ink · observed", hex: "#CBCAC0" },
  { name: "Light · observed non-body", hex: "#A4ABA3" },
  { name: "Cool Neutral · observed swatch", hex: "#E2D3C4" },
  { name: "Almost Black · observed swatch", hex: "#161010" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · Computed + 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Material Kitchen"
    subtitle="C 级跨市场快照 · Rom / Teodor · 深色方形购物控件"
    metaTags={["C 级 · 不判价格/性能赢家", "The 8\" Knife · Cool Neutral $105", "Chrome CDP computed", "三次性能警告保留"]}
    accentBg="#1D322D" accentInk="#CBCAC0"
    specimenFontFamily='"Teodor", Georgia, serif'
    fontFamiliesLabel="Rom · Teodor（图标/评论字体另列）" fontWeightsLabel="实测 Rom 400 · Teodor 字重未采样"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "Body（实测字号；行高未采样）", size: "14px", weight: 400, lineHeight: "normal", fontFamily: '"Rom", Arial, sans-serif', sample: "Kitchen confidence starts here" },
      { label: "PDP 主按钮（实测）", size: "16px", weight: 400, lineHeight: "22px", fontFamily: '"Rom", Arial, sans-serif', sample: "Add to cart · $105" },
      { label: "治理正文（非原站实测）", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"Rom", Arial, sans-serif', sample: "Hand-wash recommended" },
    ]}
    radii={[{ label: "PDP 按钮与数量输入（实测）", value: "0px" }, { label: "颜色色卡（实测）", value: "50%" }, { label: "卡片（本地抽象，非实测）", value: "0px" }]}
    spacings={[{ label: "PDP 主按钮（实测）", px: 60 }, { label: "数量输入（实测）", px: 60 }, { label: "色卡高度（实测）", px: 21 }, { label: "抽象组件最小触控治理", px: 44 }]}
  />,
};

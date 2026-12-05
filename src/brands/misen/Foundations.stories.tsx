import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Misen/基础规范", id: "misen-foundations", parameters: { brand: "misen", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas · observed body", hex: "#FFFFFF" },
  { name: "Ink · observed body", hex: "#000000" },
  { name: "CTA Blue · observed", hex: "#1585EE" },
  { name: "Original CTA Ink · observed", hex: "#FFFFFF" },
  { name: "Muted · observed quantity", hex: "#515151" },
  { name: "Blue · observed swatch", hex: "#2E5283" },
  { name: "Red · observed swatch", hex: "#D82327" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · Computed + 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Misen"
    subtitle="C 级 JPY 快照 · polymath / polymath-display · 蓝色高密度控件"
    metaTags={["C 级 · 不判价格/性能赢家", "Blue variant · ¥15,225", "Chrome CDP computed", "TBT 波动与警告保留"]}
    accentBg="#1585EE" accentInk="#000000"
    specimenFontFamily='"polymath-display", Arial, sans-serif'
    fontFamiliesLabel="polymath · polymath-display（评论图标另列）" fontWeightsLabel="实测控件 500 · 700 · 800"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "Body（实测字号；行高未采样）", size: "16px", weight: 500, lineHeight: "normal", fontFamily: '"polymath", Arial, sans-serif', sample: "8 Inch Blue Handle Chef Knife" },
      { label: "PDP 主按钮（实测）", size: "16px", weight: 800, lineHeight: "22.4px", fontFamily: '"polymath-display", Arial, sans-serif', sample: "ADD TO CART" },
      { label: "PDP 折叠行（实测）", size: "22px", weight: 700, lineHeight: "26.4px", fontFamily: '"polymath-display", Arial, sans-serif', sample: "Use & Care · Specifications" },
    ]}
    radii={[{ label: "PDP 主按钮（实测）", value: "2px" }, { label: "Gallery（:root 实测）", value: "0px" }, { label: "颜色色卡（实测）", value: "100px" }]}
    spacings={[{ label: "PDP 主按钮（实测）", px: 52 }, { label: "折叠行（实测）", px: 49 }, { label: "色卡高度（实测）", px: 16 }, { label: "抽象组件最小触控治理", px: 44 }]}
  />,
};

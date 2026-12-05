import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "S'well/基础规范", id: "swell-foundations", parameters: { brand: "swell", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Text Black · inline token", hex: "#000000" },
  { name: "Primary Button · 26 26 26", hex: "#1A1A1A" },
  { name: "Secondary Blue · 2 54 255", hex: "#0236FF" },
  { name: "Surface · inline token", hex: "#FFFFFF" },
  { name: "Muted · local governance", hex: "#525252" },
  { name: "Subtle · local governance", hex: "#F5F5F5" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 首页源码 token",
  render: () => <DesignSystemBoard
    brandName="S'well"
    subtitle="C 级首页静态证据 · 非 computed CSS · PDP 429 · 性能 not_collected"
    metaTags={["inline CSS only", "visual not captured", "PDP HTTP 429", "not_comparable"]}
    accentBg="#1A1A1A" accentInk="#FFFFFF"
    specimenFontFamily='"SharpBold10", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="SharpBold10 · SharpMedium23 · SharpBook23（源码变量）"
    fontWeightsLabel="源码 400 / 500；未做 computed 字体审核"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "H1 · 本地将源码数值 44 映射为 px", size: "44px", weight: 400, lineHeight: "1.15", letterSpacing: "0", fontFamily: '"SharpBold10", Arial, sans-serif', sample: "Glass Original Bottle" },
      { label: "H2 · 本地将源码数值 34 映射为 px", size: "34px", weight: 400, lineHeight: "1.2", letterSpacing: "0", fontFamily: '"SharpMedium23", Arial, sans-serif', sample: "Pure glass. Zero plastic." },
      { label: "正文 · 本地将源码数值 16 映射为 px", size: "16px", weight: 400, lineHeight: "24px", letterSpacing: "0", fontFamily: '"SharpBook23", Arial, sans-serif', sample: "18oz · homepage static text" },
      { label: "按钮 · 源码 14 / 500 / 0.7px", size: "14px", weight: 500, lineHeight: "20px", letterSpacing: "0.7px", fontFamily: '"SharpBook23", Arial, sans-serif', sample: "SHOP NOW" },
    ]}
    radii={[{ label: "Buttons · 源码", value: "40px" }, { label: "Variant pills · 源码", value: "40px" }, { label: "Inputs · 源码", value: "0px" }, { label: "Cards / popup · 源码", value: "0px" }]}
    spacings={[{ label: "最小触控 · 本地治理", px: 44 }, { label: "按钮中尺寸 · 本地治理", px: 48 }, { label: "输入高 · 源码 3.125rem", px: 50 }, { label: "按钮水平 padding · 源码", px: 40 }]}
  />,
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = {
  title: "Bang & Olufsen/基础规范",
  id: "bang-olufsen-foundations",
  parameters: { brand: "bang-olufsen", board: true, layout: "fullscreen" },
};
export default meta;

const palette = [
  { name: "Warm Ivory", hex: "#FCFAEE" },
  { name: "Pure Gallery", hex: "#FFFFFF" },
  { name: "Soft Mist", hex: "#F6F6F6" },
  { name: "Warm Charcoal", hex: "#191817" },
  { name: "Deep Slate Swatch", hex: "#26333F" },
  { name: "Muted Pewter", hex: "#555555" },
  { name: "Stone Rim", hex: "#ACA69F" },
  { name: "Forest Status", hex: "#234923" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="Bang & Olufsen"
      subtitle="丹麦百年声学静奢 · 单字族克制排版与 40px 胶囊几何实测"
      metaTags={["自研 Next.js Pages Router", "Beoplay H100 From $2,200", "BeoSupreme 单字族", "40px Pill + 50% Swatch"]}
      accentBg="#191817"
      accentInk="#FCFAEE"
      specimenFontFamily='"BeoSupreme", "Lexend Deca", "Helvetica Neue", Arial, sans-serif'
      fontFamiliesLabel="BeoSupreme（回退 Lexend Deca）· 移动端单字族"
      fontWeightsLabel="克制字重 400 · 500（不滥用粗体）"
      colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
      typeScale={[
        { label: "产品叙事大标 (h2)", size: "48px", weight: 400, lineHeight: "64px", letterSpacing: "-0.5px", fontFamily: '"Lexend Deca", sans-serif', sample: "Ultimate over-ear headphones" },
        { label: "分类标题 (h1/plp)", size: "24px", weight: 400, lineHeight: "36px", letterSpacing: "normal", fontFamily: '"Lexend Deca", sans-serif', sample: "All headphones (14)" },
        { label: "正文与胶囊按钮", size: "16px", weight: 500, lineHeight: "26px", letterSpacing: "0.1px", fontFamily: '"Lexend Deca", sans-serif', sample: "Shop · From $2,200" },
        { label: "PDP 克制型号标 (h1)", size: "14px", weight: 400, lineHeight: "24px", letterSpacing: "1.7px", fontFamily: '"Lexend Deca", sans-serif', sample: "BEOPLAY H100" },
      ]}
      radii={[
        { label: "核心胶囊按钮", value: "40px" },
        { label: "材质圆形色卡", value: "50%" },
        { label: "表单与辅助弹窗", value: "3px" },
      ]}
      spacings={[
        { label: "色卡直径", px: 25 },
        { label: "胶囊主按钮", px: 44 },
        { label: "表单与大按钮", px: 48 },
        { label: "顶部通栏导航", px: 76 },
      ]}
    />
  ),
};

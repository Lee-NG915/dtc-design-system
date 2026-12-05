import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Moleskine/基础规范", id: "moleskine-foundations", parameters: { brand: "moleskine", board: true, layout: "fullscreen" } };
export default meta;
const palette = [{ name: "Warm Canvas · observed", hex: "#FFFCF8" }, { name: "Commerce Ink · observed", hex: "#211D1D" }, { name: "Member Orange · observed", hex: "#FB663A" }, { name: "Body Ink · observed", hex: "#212529" }, { name: "Sapphire · product reference", hex: "#2B4B7A" }, { name: "Ivory paper · reference", hex: "#F5EEDC" }];

export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG", render: () => <DesignSystemBoard
  brandName="Moleskine" subtitle="经典创意笔记本 · C 级跨市场与性能波动样本" metaTags={["C 级 · USD", "Large Dotted $26", "Brandon Grotesque", "首次 CLS 0.3086"]}
  accentBg="#211D1D" accentInk="#FFFFFF" specimenFontFamily='"Brandon Grotesque", Helvetica, sans-serif'
  fontFamiliesLabel="Brandon Grotesque · Helvetica system" fontWeightsLabel="实测 400 / 500；标题 line-height 0 不继承"
  colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
  typeScale={[
    { label: "PDP H1 桌面（实测）", size: "40px", weight: 500, lineHeight: "1.1（治理）", fontFamily: '"Brandon Grotesque", Helvetica, sans-serif', sample: "Classic Notebook" },
    { label: "PDP H1 移动（实测）", size: "27.85px", weight: 500, lineHeight: "1.15（治理）", fontFamily: '"Brandon Grotesque", Helvetica, sans-serif', sample: "Classic Notebook" },
    { label: "Body 桌面（实测）", size: "20px", weight: 400, lineHeight: "28px", fontFamily: '"Brandon Grotesque", Helvetica, sans-serif', sample: "Large · Dotted · Sapphire Blue" },
  ]}
  radii={[{ label: "Add to bag（实测）", value: "4px" }, { label: "尺寸/内页选项（实测）", value: "30px" }, { label: "主卡片", value: "0px" }]}
  spacings={[{ label: "Add to bag（实测）", px: 48 }, { label: "选项高度（实测）", px: 42 }, { label: "治理最小触控", px: 44 }, { label: "抽象区块间距", px: 64 }]}
/> };

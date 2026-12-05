import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "LEUCHTTURM1917/基础规范", id: "leuchtturm1917-foundations", parameters: { brand: "leuchtturm1917", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas · observed", hex: "#FFFFFF" },
  { name: "Ink · observed", hex: "#000000" },
  { name: "Personalize · observed", hex: "#393D3F" },
  { name: "Add to Cart · observed", hex: "#666D6E" },
  { name: "Gold · product reference", hex: "#C9A768" },
  { name: "Chamois paper · reference", hex: "#F2E8CF" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="LEUCHTTURM1917"
    subtitle="规格透明的手写归档工具 · C 级跨市场样本"
    metaTags={["C 级 · 不换汇", "SKU 400433", "Helvetica · 5px", "三次性能无警告"]}
    accentBg="#393D3F" accentInk="#FFFFFF"
    specimenFontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontFamiliesLabel="Helvetica Regular · Helvetica Neue Bold"
    fontWeightsLabel="computed 400 · 字体名与字重分开记录"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "PDP H1 桌面（实测）", size: "28px", weight: 400, lineHeight: "30.8px", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', sample: "Notebook Medium (A5)" },
      { label: "PDP H1 移动（实测）", size: "22px", weight: 400, lineHeight: "24.2px", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', sample: "Notebook Medium (A5)" },
      { label: "Body（实测）", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"Helvetica Regular", Helvetica, Arial, sans-serif', sample: "251 numbered pages · 80 g/m²" },
    ]}
    radii={[{ label: "Personalize（实测）", value: "5px" }, { label: "Add to Cart 外侧（实测）", value: "5px" }, { label: "内容卡片", value: "0px" }]}
    spacings={[{ label: "Personalize（实测）", px: 42 }, { label: "Add to Cart（实测）", px: 50 }, { label: "治理最小触控", px: 44 }, { label: "抽象区块间距", px: 64 }]}
  />,
};

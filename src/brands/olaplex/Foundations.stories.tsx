import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "OLAPLEX/基础规范", id: "olaplex-foundations", parameters: { brand: "olaplex", board: true, layout: "fullscreen" } };
export default meta;
const palette = [{ name: "Canvas · observed", hex: "#FFFFFF" }, { name: "Ink · observed", hex: "#000000" }, { name: "Brand red · :root", hex: "#D91920" }, { name: "Commerce grey · observed", hex: "#222222" }, { name: "Quiet surface · observed", hex: "#F5F5F5" }];

export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG", render: () => <DesignSystemBoard
  brandName="OLAPLEX" subtitle="专业修护科技护发 · B 级容量与使用方式差异" metaTags={["B 级 · 100mL", "USD 34 / 订阅 30.60", "ABC Diatype", "约 51MB 传输"]}
  accentBg="#000000" accentInk="#FFFFFF" specimenFontFamily='"ABC Diatype", Helvetica, Arial, sans-serif'
  fontFamiliesLabel="ABC Diatype · ABC Diatype Semi-Mono" fontWeightsLabel="实测 400 / 600 / 700"
  colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
  typeScale={[
    { label: "Body / 导航（实测）", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"ABC Diatype", Helvetica, Arial, sans-serif', sample: "N°.3PLUS COMPLETE REPAIR TREATMENT" },
    { label: "规格与微文案（实测）", size: "12px", weight: 700, lineHeight: "12px", fontFamily: '"ABC Diatype Semi-Mono", monospace', sample: "FULL SIZE (100ML) · $34" },
    { label: "证据治理正文", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"ABC Diatype", Helvetica, Arial, sans-serif', sample: "3-minute pre-shampoo treatment" },
  ]}
  radii={[{ label: "规格 pill（实测）", value: "60px" }, { label: "ADD 小按钮（实测）", value: "9999px" }, { label: "主按钮（治理）", value: "999px" }]}
  spacings={[{ label: "规格 pill 高度（实测）", px: 30 }, { label: "治理主按钮", px: 48 }, { label: "治理最小触控", px: 44 }, { label: "抽象区块间距", px: 64 }]}
/> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Grown Alchemist/基础规范", id: "grown-alchemist-foundations", parameters: { brand: "grown-alchemist", board: true, layout: "fullscreen" } };
export default meta;
const palette = [{ name: "Canvas · observed", hex: "#FFFFFF" }, { name: "Ink · observed", hex: "#000000" }, { name: "Grey 90 · observed", hex: "#606060" }, { name: "Grey light · observed", hex: "#D3D4D6" }, { name: "Gunmetal · observed", hex: "#7E7B79" }, { name: "Packaging sand · reference", hex: "#C8A77E" }];

export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG", render: () => <DesignSystemBoard
  brandName="Grown Alchemist" subtitle="植物科技编辑护肤 · B 级容量差异样本" metaTags={["B 级 · 200ml vs 250ml", "USD 38 / 订阅 32.30", "EuropaGro + ArialNarrow", "三次性能波动"]}
  accentBg="#000000" accentInk="#FFFFFF" specimenFontFamily='"EuropaGroSHOP-MedCon", Helvetica, Arial, sans-serif'
  fontFamiliesLabel="EuropaGroSHOP-MedCon · ArialNarrow · DM Sans" fontWeightsLabel="实测核心字重 400 / 500 / 600"
  colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
  typeScale={[
    { label: "Body（实测）", size: "18px", weight: 500, lineHeight: "27px", fontFamily: '"ArialNarrow", Helvetica, Arial, sans-serif', sample: "Gentle Gel Facial Cleanser" },
    { label: "Heading / 控件（实测）", size: "16px", weight: 500, lineHeight: "24px", fontFamily: '"EuropaGroSHOP-MedCon", Helvetica, Arial, sans-serif', sample: "200ML · $38" },
    { label: "证据治理正文", size: "16px", weight: 500, lineHeight: "24px", fontFamily: '"ArialNarrow", Helvetica, Arial, sans-serif', sample: "Subscribe & Save 15% · $32.30" },
  ]}
  radii={[{ label: "规格按钮（实测）", value: "4px" }, { label: "输入治理", value: "8px" }, { label: "卡片（实测 :root）", value: "4px" }]}
  spacings={[{ label: "规格按钮（实测）", px: 48 }, { label: "导航触控（实测）", px: 48 }, { label: "订阅行（抽象）", px: 64 }, { label: "治理最小触控", px: 44 }]}
/> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "K18/基础规范", id: "k18-foundations", parameters: { brand: "k18", board: true, layout: "fullscreen" } };
export default meta;
const palette = [{ name: "Canvas · observed", hex: "#FFFFFF" }, { name: "Ink · observed", hex: "#000000" }, { name: "Card media · :root", hex: "#F5F4F0" }, { name: "Product media lime · reference", hex: "#D9EA00" }, { name: "Star rating · observed", hex: "#655DC6" }];

export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG", render: () => <DesignSystemBoard
  brandName="K18" subtitle="分子科技修护护发 · B 级容量与使用方式差异" metaTags={["B 级 · 50mL", "USD 75 / 订阅 67.50", "Helvetica Neue", "三次加载警告"]}
  accentBg="#000000" accentInk="#D9EA00" specimenFontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
  fontFamiliesLabel="Helvetica Neue · GT Standard M" fontWeightsLabel="实测 400 / 500 / 700"
  colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
  typeScale={[
    { label: "PDP H1（实测/抽象）", size: "clamp(32px, 5vw, 64px)", weight: 700, lineHeight: "1.05", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', sample: "full-size leave-in molecular repair hair mask" },
    { label: "Body（实测）", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', sample: "4-minute leave-in treatment" },
    { label: "CTA / Accordion（实测）", size: "13–16px", weight: 700, lineHeight: "1.1", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', sample: "ADD TO CART · $75.00" },
  ]}
  radii={[{ label: "主按钮（实测/治理）", value: "0px" }, { label: "尺寸选项（实测）", value: "0px" }, { label: "Okendo 第三方 pill", value: "100px" }]}
  spacings={[{ label: "PDP 移动 CTA（实测）", px: 48 }, { label: "用量/规格卡（实测）", px: 50 }, { label: "治理最小触控", px: 44 }, { label: "抽象区块间距", px: 64 }]}
/> };

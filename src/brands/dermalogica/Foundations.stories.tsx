import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Dermalogica/基础规范", id: "dermalogica-foundations", parameters: { brand: "dermalogica", board: true, layout: "fullscreen" } };
export default meta;
const palette = [{ name: "Canvas · observed", hex: "#FFFFFF" }, { name: "Slate body · observed", hex: "#5B6670" }, { name: "Primary · observed", hex: "#505862" }, { name: "Secondary blue · observed", hex: "#5D94D6" }, { name: "Background 2 · observed", hex: "#F1F2F3" }, { name: "Active slate · observed", hex: "#454D54" }];

export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG", render: () => <DesignSystemBoard
  brandName="Dermalogica" subtitle="专业护肤教育零售 · B 级容量差异样本" metaTags={["B 级 · 250ml", "USD 49 · 订阅同价", "helvetica-lt-pro", "第一次性能警告"]}
  accentBg="#5B6670" accentInk="#FFFFFF" specimenFontFamily='"helvetica-lt-pro", Helvetica, Arial, sans-serif'
  fontFamiliesLabel="helvetica-lt-pro · Swiper icons 另列" fontWeightsLabel="实测 300 / 400 / 700"
  colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
  typeScale={[
    { label: "Body（实测）", size: "16px", weight: 300, lineHeight: "24px", fontFamily: '"helvetica-lt-pro", Helvetica, Arial, sans-serif', sample: "special cleansing gel" },
    { label: "折叠行（实测）", size: "16px", weight: 300, lineHeight: "28.8px", fontFamily: '"helvetica-lt-pro", Helvetica, Arial, sans-serif', sample: "HOW TO USE" },
    { label: "尺寸选项（实测）", size: "14px", weight: 700, lineHeight: "14px", fontFamily: '"helvetica-lt-pro", Helvetica, Arial, sans-serif', sample: "8.4 oz · Best Seller" },
  ]}
  radii={[{ label: "按钮（:root）", value: "2px" }, { label: "输入框（:root）", value: "0px" }, { label: "尺寸 pill（:root）", value: "40px" }]}
  spacings={[{ label: "尺寸选项高度（实测）", px: 36 }, { label: "折叠行高度（实测）", px: 57 }, { label: "治理最小触控", px: 44 }, { label: "抽象区块间距", px: 64 }]}
/> };

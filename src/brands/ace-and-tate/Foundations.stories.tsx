import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Ace & Tate/基础规范", id: "ace-and-tate-foundations", parameters: { brand: "ace-and-tate", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Optical Black", hex: "#000000" },
  { name: "Electric Blue CTA", hex: "#2F26DD" }, { name: "Carousel Grey", hex: "#D9D9D9" },
  { name: "Measured Border", hex: "#BBBBBB" }, { name: "Governed Muted", hex: "#525252" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Ace & Tate"
    subtitle="荷兰英语站 · AmperSans 单一字族与电光蓝配镜操作"
    metaTags={["Next.js + styled-components", "Jude from €145 incl. Rx", "AmperSans", "9999px Pill"]}
    accentBg="#2F26DD" accentInk="#FFFFFF"
    specimenFontFamily='"AmperSans", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="AmperSans · AmperSans Fallback"
    fontWeightsLabel="实测 200 · 400 · 500"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "PDP 主标题 (h1)", size: "43px", weight: 500, lineHeight: "53px", letterSpacing: "-0.645px", fontFamily: '"AmperSans", sans-serif', sample: "Jude" },
      { label: "Footer 内容标题 (h2)", size: "43px", weight: 500, lineHeight: "53px", letterSpacing: "-0.645px", fontFamily: '"AmperSans", sans-serif', sample: "Find your next frames." },
      { label: "PDP 产品叙事", size: "24px", weight: 500, lineHeight: "32px", letterSpacing: "-0.36px", fontFamily: '"AmperSans", sans-serif', sample: "An easygoing, lightweight frame." },
      { label: "治理版正文", size: "16px", weight: 400, lineHeight: "28px", fontFamily: '"AmperSans", sans-serif', sample: "Single vision · Essential included" },
    ]}
    radii={[{ label: "按钮与胶囊徽章", value: "9999px" }, { label: "配置卡片", value: "2px" }, { label: "颜色选择器", value: "50%" }]}
    spacings={[{ label: "公告条样本", px: 36 }, { label: "登录 Continue", px: 46 }, { label: "PDP 主 CTA", px: 48 }, { label: "桌面网格外边距", px: 64 }]}
  />,
};

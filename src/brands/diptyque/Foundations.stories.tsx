import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Diptyque/基础规范", id: "diptyque-foundations", parameters: { brand: "diptyque", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Surface Subtle", hex: "#F8F8F8" },
  { name: "Ink Black", hex: "#000000" },
  { name: "Governed Muted", hex: "#4D4D4D" },
  { name: "Announcement Navy", hex: "#24354F" },
  { name: "Border", hex: "#E9E9E9" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Diptyque"
    subtitle="编辑式香氛 · Apercu Pro 正文与 Saint Germain 展示层"
    metaTags={["US Shopify storefront", "Eau Rose EDP 75ml · US$260", "Product JSON-LD", "48px 主 CTA"]}
    accentBg="#24354F"
    accentInk="#FFFFFF"
    specimenFontFamily='"Diptyque Saint Germain", Georgia, serif'
    fontFamiliesLabel="Apercu Pro · Diptyque Saint Germain · 开源回退"
    fontWeightsLabel="产品名 700 · 展示标题 400 · 控件 400"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "PDP 产品名（实测）", size: "32px", weight: 700, lineHeight: "normal", letterSpacing: "normal", fontFamily: '"Apercu Pro", "Helvetica Neue", Arial, sans-serif', sample: "EAU ROSE · Eau de parfum" },
      { label: "展示标题（实测）", size: "32px", weight: 400, lineHeight: "38px", letterSpacing: "normal", fontFamily: '"Diptyque Saint Germain", Georgia, serif', sample: "Start the journey" },
      { label: "正文（实测）", size: "16px", weight: 400, lineHeight: "24px", letterSpacing: "normal", fontFamily: '"Apercu Pro", "Helvetica Neue", Arial, sans-serif', sample: "Full transparency and a corresponding trial sample." },
      { label: "主按钮（实测）", size: "16px", weight: 400, lineHeight: "18px", letterSpacing: "normal", fontFamily: '"Diptyque Saint Germain", Georgia, serif', sample: "Add to bag · US $260" },
    ]}
    radii={[{ label: "主按钮 / 输入框", value: "0px" }, { label: "内容卡", value: "0px" }, { label: "快速操作", value: "999px" }]}
    spacings={[{ label: "公告条实测", px: 40 }, { label: "页头实测", px: 120 }, { label: "主 CTA 实测", px: 48 }, { label: "区块间距抽象", px: 64 }]}
  />,
};

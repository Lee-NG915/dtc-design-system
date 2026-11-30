import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";

const meta: Meta = {
  title: "Maiden Home/基础规范",
  id: "maiden-home-foundations",
  parameters: {
    brand: "maiden-home",
    board: true,
    layout: "fullscreen",
  },
};
export default meta;

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="Maiden Home"
      subtitle="建筑感极简主义 · 跨 5 大公开漏斗页实测的单色画廊色板与全站 0px 锐角几何体系"
      metaTags={["Shopify Plus", "$2,800–$8,850+", "Maison Neue", "0px 锐角"]}
      accentBg="#F0F0E1"
      accentInk="#1F1F1F"
      specimenFontFamily='"Maison Neue", "Helvetica Neue", Helvetica, Arial, sans-serif'
      fontFamiliesLabel="Maison Neue / ABC Whyte"
      fontWeightsLabel="实测字重 400 · 600 · 700"
      colors={[
        { name: "画布纯白 Canvas", hex: "#FFFFFF" },
        { name: "浅象牙白 Ivory Light", hex: "#F9F9F3" },
        { name: "主象牙底 Primary Ivory", hex: "#F0F0E1" },
        { name: "浅暖褐 Taupe Light", hex: "#A4998C" },
        { name: "深暖褐 Taupe Dark", hex: "#7A6A57" },
        { name: "板岩蓝 Slate Accent", hex: "#303B43" },
        { name: "正文炭灰 Body Ink", hex: "#333333" },
        { name: "纯黑强调 Pure Black", hex: "#000000" },
      ]}
      typeScale={[
        {
          label: "PDP 主标题 (h1)",
          size: "24px",
          weight: 400,
          lineHeight: "36px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "The Varick Sofa — Mohair Mink",
        },
        {
          label: "区块二级标题 (h2)",
          size: "18px",
          weight: 400,
          lineHeight: "27px",
          letterSpacing: "0.72px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "The Dining Edit · Handcrafted in North Carolina",
        },
        {
          label: "正文与配置项",
          size: "16px",
          weight: 400,
          lineHeight: "26px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: 'DEPTH & SIZE · Classic / 100" Width · Mohair Mink',
        },
        {
          label: "主行动按钮 CTA",
          size: "14px",
          weight: 600,
          lineHeight: "21px",
          letterSpacing: "0.56px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "Add to Cart $8,850 · Customize from $3,925",
        },
      ]}
      radii={[
        { label: "按钮与卡片", value: "0px" },
        { label: "输入框与弹窗", value: "0px" },
        { label: "面料变体胶囊", value: "40px" },
      ]}
      spacings={[
        { label: "输入框", px: 41 },
        { label: "主按钮", px: 47 },
        { label: "折叠行", px: 57 },
        { label: "顶栏", px: 72 },
      ]}
    />
  ),
};

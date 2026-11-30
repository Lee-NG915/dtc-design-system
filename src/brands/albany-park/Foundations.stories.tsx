import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";

const meta: Meta = {
  title: "Albany Park/基础规范",
  id: "albany-park-foundations",
  parameters: {
    brand: "albany-park",
    board: true,
    layout: "fullscreen",
  },
};
export default meta;

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板",
  render: () => (
    <DesignSystemBoard
      brandName="Albany Park"
      subtitle="暖调现代模块化沙发 · 已完成首页、PLP、PDP、Cart 与 Account 5 大公开漏斗页实测"
      metaTags={["Shopify Plus", "$1,500–$5,400+", "Neue Montreal + Open Sans", "2px 色卡 · 4px 按钮"]}
      accentBg="#E2D8C7"
      accentInk="#2A2A2A"
      specimenFontFamily='"Neue Montreal Light", "Helvetica Neue", Helvetica, Arial, sans-serif'
      fontFamiliesLabel="Neue Montreal / Open Sans"
      fontWeightsLabel="实测字重 300 · 400"
      colors={[
        { name: "画布纯白 Canvas", hex: "#FFFFFF" },
        { name: "暖燕麦底 Warm Oat", hex: "#F4F3EE" },
        { name: "暖沙促销条 Warm Sand", hex: "#E2D8C7" },
        { name: "浅灰描边 Border Silver", hex: "#BFC0C0" },
        { name: "PLP 促销红褐", hex: "#A65A3A" },
        { name: "PDP 促销赤红", hex: "#A1371D" },
        { name: "促销暖棕 Sale Brown", hex: "#786554" },
        { name: "深炭主墨 Primary Ink", hex: "#2A2A2A" },
      ]}
      typeScale={[
        {
          label: "展示大标 (h2)",
          size: "40px",
          weight: 400,
          lineHeight: "44px",
          fontFamily: '"Neue Montreal Light", Helvetica, Arial, sans-serif',
          sample: "Meet Kova",
        },
        {
          label: "PDP 主标题 (h1)",
          size: "24px",
          weight: 400,
          lineHeight: "29px",
          fontFamily: '"Neue Montreal Light", Helvetica, Arial, sans-serif',
          sample: "Barton Chaise Sectional",
        },
        {
          label: "PDP 主行动按钮 CTA",
          size: "20px",
          weight: 400,
          lineHeight: "24px",
          fontFamily: '"Open Sans Regular", "Open Sans", Arial, sans-serif',
          sample: "Add to cart · Built in 7 Days",
        },
        {
          label: "正文与折叠面板",
          size: "16px",
          weight: 400,
          lineHeight: "24px",
          fontFamily: '"Open Sans Regular", "Open Sans", Arial, sans-serif',
          sample: "Description · Dimensions · Assembly Instructions · Shipping & Returns",
        },
      ]}
      radii={[
        { label: "面料色卡方片", value: "2px" },
        { label: "按钮与输入框", value: "4px" },
        { label: "吸顶加购胶囊", value: "35px" },
      ]}
      spacings={[
        { label: "色卡", px: 30 },
        { label: "搜索框", px: 45 },
        { label: "折叠行", px: 60 },
        { label: "加购钮", px: 63 },
        { label: "顶栏", px: 89 },
      ]}
    />
  ),
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Byredo/基础规范", id: "byredo-foundations", parameters: { brand: "byredo", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas White", hex: "#FFFFFF" },
  { name: "Product Mist", hex: "#F5F5F5" },
  { name: "Ink Black", hex: "#000000" },
  { name: "Governed Muted", hex: "#5C5C5C" },
  { name: "Border", hex: "#C8C8C8" },
  { name: "Border Subtle", hex: "#E5E5E5" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Byredo"
    subtitle="黑白极简 · 大写无衬线 · 直角购物控件与 Try it first"
    metaTags={["US storefront", "Mojave Ghost EDP 50ml · US$235", "byredoSans", "44px 主 CTA"]}
    accentBg="#000000"
    accentInk="#FFFFFF"
    specimenFontFamily='"byredoSans", "Helvetica Neue", Arial, sans-serif'
    fontFamiliesLabel="byredoSans · 开源回退 Helvetica Neue / Arial"
    fontWeightsLabel="产品标题 400 · 控件 400 · 正文 16px 治理"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "PDP 产品名（实测）", size: "24px", weight: 400, lineHeight: "32px", letterSpacing: "0.6px", fontFamily: '"byredoSans", "Helvetica Neue", Arial, sans-serif', sample: "MOJAVE GHOST" },
      { label: "内容区标题（实测）", size: "24px", weight: 400, lineHeight: "28px", letterSpacing: "0.6px", fontFamily: '"byredoSans", "Helvetica Neue", Arial, sans-serif', sample: "THE COLLECTION" },
      { label: "正文（治理版）", size: "16px", weight: 400, lineHeight: "24px", letterSpacing: "normal", fontFamily: '"byredoSans", "Helvetica Neue", Arial, sans-serif', sample: "A 2ml sample accompanies the full-size purchase." },
      { label: "主按钮（实测）", size: "12px", weight: 400, lineHeight: "16px", letterSpacing: "0.3px", fontFamily: '"byredoSans", "Helvetica Neue", Arial, sans-serif', sample: "ADD TO CART" },
    ]}
    radii={[{ label: "主按钮 / 输入框", value: "0px" }, { label: "购买卡", value: "2px" }, { label: "规格选择", value: "50%" }]}
    spacings={[{ label: "PDP 页头实测", px: 84 }, { label: "主 CTA 实测", px: 44 }, { label: "输入框治理", px: 48 }, { label: "区块间距抽象", px: 64 }]}
  />,
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";

const meta: Meta = { title: "Fable Pets/基础规范", id: "fable-pets-foundations", parameters: { brand: "fable-pets", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas", hex: "#FEFDFD" }, { name: "Fable Ink", hex: "#030E28" },
  { name: "Raindrop CTA", hex: "#B0C7FA" }, { name: "Signal Lime", hex: "#C9FD5B" },
  { name: "Sage", hex: "#CFE1BD" }, { name: "Blush", hex: "#F6D7C7" },
  { name: "Governed Muted", hex: "#515357" }, { name: "Observed Help Grey", hex: "#7C7F85" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG",
  render: () => <DesignSystemBoard
    brandName="Fable Pets"
    subtitle="功能驱动宠物用品 · 以宠物属性筛选和尺寸问答降低选择成本"
    metaTags={["Shopify + Okendo", "Signature Leash $49", "Gelica + Moderat", "4px + Raindrop CTA"]}
    accentBg="#030E28" accentInk="#FFFFFF"
    specimenFontFamily='"Gelica", Georgia, serif'
    fontFamiliesLabel="Gelica · Moderat" fontWeightsLabel="实测核心字重 400 · 500 · 600"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "首页展示标题 (h1)", size: "60px", weight: 500, lineHeight: "60px", letterSpacing: "-0.6px", fontFamily: '"Gelica", Georgia, serif', sample: "HOLIDAY SALE" },
      { label: "PDP / Account (h1)", size: "32px", weight: 500, lineHeight: "48px", letterSpacing: "0.16px", fontFamily: '"Gelica", Georgia, serif', sample: "Signature Leash" },
      { label: "正文与控件（治理）", size: "16px", weight: 500, lineHeight: "24px", letterSpacing: "0.16px", fontFamily: '"Moderat", Arial, sans-serif', sample: "Blush · M · 1 in × 50 in" },
      { label: "PDP 描述（原站实测）", size: "12px", weight: 400, lineHeight: "18px", letterSpacing: "0.16px", fontFamily: '"Moderat", Arial, sans-serif', sample: "Durable, waterproof, ready to go" },
    ]}
    radii={[{ label: "主按钮与徽章", value: "4px" }, { label: "邮件输入框", value: "0px" }, { label: "色卡", value: "50%" }]}
    spacings={[{ label: "PDP 主按钮（实测）", px: 40 }, { label: "治理后中按钮", px: 44 }, { label: "邮件输入框", px: 48 }, { label: "PDP FAQ 行", px: 80 }]}
  />,
};

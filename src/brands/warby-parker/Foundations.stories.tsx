import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Warby Parker/基础规范", id: "warby-parker-foundations", parameters: { brand: "warby-parker", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Cosmos", hex: "#121212" }, { name: "Jet Ink", hex: "#041540" },
  { name: "Brand Ink", hex: "#072369" }, { name: "Blueprint", hex: "#1050D0" },
  { name: "Warby Blue", hex: "#00A2E1" }, { name: "Ivory", hex: "#FAF8F5" },
  { name: "Chalk", hex: "#F6F7F5" }, { name: "Graphite", hex: "#72777C" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 自动 WCAG · 静态证据",
  render: () => <DesignSystemBoard
    brandName="Warby Parker"
    subtitle="官方 --wp-* 静态令牌旁证 · 当前商品页直采受限"
    metaTags={["Next.js public CSS", "Percey from $95 · index", "ABC Social + Ivory LL", "100px Pill"]}
    accentBg="#072369" accentInk="#FFFFFF"
    specimenFontFamily='"IvoryLL", Georgia, serif'
    fontFamiliesLabel="ABC Social · Ivory LL"
    fontWeightsLabel="静态 VTO 标题 400 · 组件治理 500"
    colors={palette.map((color) => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "静态 VTO Overlay · desktop", size: "40px", weight: 400, lineHeight: "46px", letterSpacing: "-0.01px", fontFamily: '"IvoryLL", Georgia, serif', sample: "Find your fit" },
      { label: "静态 VTO Overlay · mobile", size: "24px", weight: 400, lineHeight: "30px", letterSpacing: "-0.01px", fontFamily: '"IvoryLL", Georgia, serif', sample: "Virtual Try-On" },
      { label: "治理版正文 · 非实测 H 级", size: "16px", weight: 400, lineHeight: "24px", fontFamily: '"ABCSocial", Arial, sans-serif', sample: "Medium · 48–20–140 · 132mm" },
    ]}
    radii={[{ label: "胶囊 / radius-full", value: "100px" }, { label: "卡片 / radius-medium", value: "12px" }, { label: "小控件 / radius-small", value: "8px" }, { label: "输入治理", value: "4px" }]}
    spacings={[{ label: "基础间距", px: 8 }, { label: "组件间距", px: 16 }, { label: "触控空间", px: 44 }, { label: "按钮样本", px: 48 }, { label: "桌面 Grid offset", px: 48 }]}
  />,
};

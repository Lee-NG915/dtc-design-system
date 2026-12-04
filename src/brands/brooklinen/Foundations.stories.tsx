import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk, contrastRatio } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Brooklinen/基础规范", id: "brooklinen-foundations", parameters: { brand: "brooklinen", board: true, layout: "fullscreen" } };
export default meta;
const palette = [
  { name: "Warm Canvas", hex: "#FDFAF8" }, { name: "Brooklinen Navy", hex: "#283455" },
  { name: "Body Ink", hex: "#0F1528" }, { name: "Muted Grey", hex: "#6E6E6E" },
  { name: "Sale Red", hex: "#A30200" }, { name: "Soft Border", hex: "#DDDDDD" },
];
const pairs = [["#283455", "#FDFAF8"], ["#FFFFFF", "#283455"], ["#6E6E6E", "#FDFAF8"], ["#FFFFFF", "#A30200"]];
export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG 对比度", render: () => <>
  <DesignSystemBoard brandName="Brooklinen" subtitle="清爽棉质床品 · Toledo 编辑标题与 Brandon 高密度购买组件"
    metaTags={["Shopify", "Queen Core $199 → $149.25", "Toledo + Brandon", "20px / 56px 控件"]}
    accentBg="#283455" accentInk="#FFFFFF" specimenFontFamily='"ToledoTS-Bold", Georgia, serif'
    fontFamiliesLabel="ToledoTS-Bold · BrandonTextWeb" fontWeightsLabel="公开字体文件 400 · 组件语义按实测字族区分"
    colors={palette.map(c => ({ ...c, name: `${c.name} · ${bestContrastInk(c.hex).label}` }))}
    typeScale={[
      { label: "首页内容标题 (h2)", size: "45px", weight: 400, lineHeight: "51.75px", fontFamily: '"ToledoTS-Bold", Georgia, serif', sample: "Why Brooklinen?" },
      { label: "PLP 分类 (h1)", size: "45px", weight: 400, lineHeight: "51.75px", fontFamily: '"ToledoTS-Bold", Georgia, serif', sample: "Classic Percale Sheets" },
      { label: "PDP 主标题 (h1)", size: "20px", weight: 400, lineHeight: "normal", letterSpacing: "-0.2px", fontFamily: '"BrandonTextWeb-Bold", Arial, sans-serif', sample: "Classic Percale Core Sheet Set" },
      { label: "正文", size: "16px", weight: 400, lineHeight: "normal", fontFamily: '"BrandonTextWeb-Regular", Arial, sans-serif', sample: "Cool, crisp, and breathable." },
    ]}
    radii={[{ label: "PDP 主按钮 / 输入", value: "20px" }, { label: "PLP 卡片", value: "4px" }, { label: "颜色色卡", value: "2px（抽象）" }]}
    spacings={[{ label: "PLP 小按钮", px: 40 }, { label: "PDP 主按钮", px: 56 }, { label: "邮件输入框", px: 56 }, { label: "抽象顶栏", px: 64 }]} />
  <section aria-label="Brooklinen 自动对比度" style={{ maxWidth: 1080, margin: "0 auto", padding: 24, background: "#FFF" }}>
    <strong>自动 WCAG 关键组合</strong><p style={{ fontSize: 13 }}>仅计算下列关键文本/底色；不替代完整页面审核。</p>
    <div style={{ display: "grid", gap: 8 }}>{pairs.map(([ink, bg]) => <div key={ink+bg} style={{ display: "flex", justifyContent: "space-between", padding: 12, background: bg, color: ink }}><span>{ink} / {bg}</span><strong>{contrastRatio(ink, bg).toFixed(2)}:1 · {contrastRatio(ink,bg)>=4.5?"AA 正文":"需复核"}</strong></div>)}</div>
  </section>
</> };

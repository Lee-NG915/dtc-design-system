import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk, contrastRatio } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Parachute/基础规范", id: "parachute-foundations", parameters: { brand: "parachute", board: true, layout: "fullscreen" } };
export default meta;
const palette = [
  { name: "Canvas White", hex: "#FFFFFF" }, { name: "Warm Stone", hex: "#F1EEE9" },
  { name: "Parachute Ink", hex: "#353331" }, { name: "Muted Taupe", hex: "#696663" },
  { name: "White Swatch", hex: "#F3F3F3" }, { name: "Soft Border", hex: "#D8D4CE" },
];
const pairs = [["#353331", "#FFFFFF"], ["#696663", "#FFFFFF"], ["#FFFFFF", "#353331"], ["#353331", "#F1EEE9"], ["#696663", "#F1EEE9"]];
export const DesignSystemSpecimen: StoryObj = { name: "设计系统画板 · 自动 WCAG 对比度", render: () => <>
  <DesignSystemBoard brandName="Parachute" subtitle="安静居家 editorial · Canela 大字影像与 Suisse Intl 低干扰选购"
    metaTags={["Shopify", "Queen Percale $269", "Canela + Suisse Intl", "4px / 44px 控件"]}
    accentBg="#353331" accentInk="#FFFFFF" specimenFontFamily='"Canela", Georgia, serif'
    fontFamiliesLabel="Canela · Suisse Intl · Petrona（空车）" fontWeightsLabel="Canela 300 / 400 · Suisse Intl 400 / 450 / 500"
    colors={palette.map(c => ({ ...c, name: `${c.name} · ${bestContrastInk(c.hex).label}` }))}
    typeScale={[
      { label: "首页 Hero (h1)", size: "112px", weight: 300, lineHeight: "95.2px", fontFamily: '"Canela", Georgia, serif', sample: "Gifts To Wish For" },
      { label: "PLP 材质展示（实测 h2）", size: "80px", weight: 300, lineHeight: "68px", fontFamily: '"Canela", Georgia, serif', sample: "Percale" },
      { label: "PDP 主标题 (h1)", size: "28px", weight: 300, lineHeight: "33.6px", fontFamily: '"Canela", Georgia, serif', sample: "Percale Sheet Set" },
      { label: "PDP 控件（实测）", size: "14px", weight: 400, lineHeight: "19.6px", fontFamily: '"Suisse Intl", Arial, sans-serif', sample: "Queen · Back Envelope" },
    ]}
    radii={[{ label: "PDP 主按钮 / 输入", value: "4px" }, { label: "首页按钮", value: "2px–4px" }, { label: "颜色色卡", value: "0px" }]}
    spacings={[{ label: "PDP 主按钮 / 输入", px: 44 }, { label: "首页主按钮", px: 48 }, { label: "PDP 折叠行", px: 64 }, { label: "抽象顶栏", px: 56 }]} />
  <section aria-label="Parachute 自动对比度" style={{ maxWidth: 1080, margin: "0 auto", padding: 24, background: "#FFF" }}>
    <strong>自动 WCAG 关键组合</strong><p style={{ fontSize: 13 }}>仅计算下列关键文本/底色；正文 Token 提升至 16px，原站 14px 控件不直接继承。</p>
    <div style={{ display: "grid", gap: 8 }}>{pairs.map(([ink, bg]) => <div key={ink+bg} style={{ display: "flex", justifyContent: "space-between", padding: 12, background: bg, color: ink }}><span>{ink} / {bg}</span><strong>{contrastRatio(ink, bg).toFixed(2)}:1 · {contrastRatio(ink,bg)>=4.5?"AA 正文":"需复核"}</strong></div>)}</div>
  </section>
</> };

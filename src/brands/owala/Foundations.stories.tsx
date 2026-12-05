import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";
import { bestContrastInk } from "../../shared/wcag";
import "./brand.css";

const meta: Meta = { title: "Owala/基础规范", id: "owala-foundations", parameters: { brand: "owala", board: true, layout: "fullscreen" } };
export default meta;

const palette = [
  { name: "Canvas · governance", hex: "#FFFFFF" },
  { name: "Graphite CTA · computed", hex: "#4B4C4E" },
  { name: "Customize · computed", hex: "#855763" },
  { name: "Category Blue · computed", hex: "#293A8F" },
  { name: "Filter Grey · computed", hex: "#E7E7E7" },
  { name: "Region Modal · computed", hex: "#171717" },
];

export const DesignSystemSpecimen: StoryObj = {
  name: "设计系统画板 · 实测与治理分栏",
  render: () => <DesignSystemBoard
    brandName="Owala"
    subtitle="C 级日本区域会话 · 指定 PDP 区域不可用 · 性能 not_collected"
    metaTags={["computed CSS", "Gilroy font names", "PDP region unavailable", "no price winner"]}
    accentBg="#4B4C4E" accentInk="#FFFFFF"
    specimenFontFamily='"Radomir-Tinkov-Gilroy-Bold", Arial, sans-serif'
    fontFamiliesLabel="Gilroy Bold / Regular / Black；PLP 另见 Extra-Bold"
    fontWeightsLabel="computed 500 / 600 / 700；未捆绑字体文件"
    colors={palette.map(color => ({ ...color, name: `${color.name} · ${bestContrastInk(color.hex).label}` }))}
    typeScale={[
      { label: "导航 pill（computed）", size: "16px", weight: 500, lineHeight: "11px", letterSpacing: "0", fontFamily: '"Radomir-Tinkov-Gilroy-Bold", Arial, sans-serif', sample: "Shop FreeSip" },
      { label: "Customize CTA（computed）", size: "20px", weight: 500, lineHeight: "19.4px", letterSpacing: "0", fontFamily: '"Radomir-Tinkov-Gilroy-Bold", Arial, sans-serif', sample: "Customize Now" },
      { label: "移动筛选（computed，待治理）", size: "12.8px", weight: 500, lineHeight: "19.2px", letterSpacing: "0", fontFamily: '"Radomir-Tinkov-Gilroy-Bold", Arial, sans-serif', sample: "Filter and Sort" },
      { label: "正文与输入（本地治理）", size: "16px", weight: 400, lineHeight: "24px", letterSpacing: "0", fontFamily: '"Radomir-Tinkov-Gilroy-Regular", Arial, sans-serif', sample: "Japan session · $ display" },
    ]}
    radii={[{ label: "导航 pill（computed）", value: "50px" }, { label: "分类 CTA（computed）", value: "47px" }, { label: "地区按钮（computed）", value: "6px" }, { label: "本地按钮治理", value: "999px" }]}
    spacings={[{ label: "移动筛选（computed，低于治理）", px: 34 }, { label: "地区按钮（computed，低于治理）", px: 40 }, { label: "最小触控（治理）", px: 44 }, { label: "导航 pill（computed）", px: 50 }, { label: "Customize（computed）", px: 60 }]}
  />,
};

import React from "react";
import type { Preview } from "@storybook/react";
import { create } from "storybook/internal/theming";
import "../src/styles/base.css";
import "../src/brands/maiden-home/brand.css";
import "../src/brands/albany-park/brand.css";
import "../src/brands/cowboy/brand.css";
import "../src/brands/tenways/brand.css";
import "../src/brands/nothing/brand.css";
import "../src/brands/bang-olufsen/brand.css";
import "../src/brands/away/brand.css";
import "../src/brands/monos/brand.css";
import "../src/brands/tonal/brand.css";
import "../src/brands/speediance/brand.css";
import "../src/brands/byredo/brand.css";
import "../src/brands/diptyque/brand.css";
import "../src/brands/brooklinen/brand.css";
import "../src/brands/parachute/brand.css";
import "../src/brands/fellow/brand.css";
import "../src/brands/baratza/brand.css";
import "../src/brands/wild-one/brand.css";
import "../src/brands/fable-pets/brand.css";
import "../src/brands/warby-parker/brand.css";
import "../src/brands/ace-and-tate/brand.css";
import "../src/brands/owala/brand.css";
import "../src/brands/swell/brand.css";
import "../src/brands/material-kitchen/brand.css";
import "../src/brands/misen/brand.css";
import "../src/brands/grown-alchemist/brand.css";
import "../src/brands/dermalogica/brand.css";
import "../src/brands/olaplex/brand.css";
import "../src/brands/k18/brand.css";
import "../src/brands/leuchtturm1917/brand.css";
import "../src/brands/moleskine/brand.css";

const docsTheme = create({
  base: "light",
  appContentBg: "#FAF7EF",
  appBg: "#FAF7EF",
  textColor: "#1F1F1F",
  textMutedColor: "#5D5B53",
  colorPrimary: "#495133",
  colorSecondary: "#495133",
  fontBase:
    '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  fontCode: '"SF Mono", ui-monospace, Menlo, monospace',
});

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const storyBrand = (context.parameters?.brand as string) || "maiden-home";
      const globalBrand = context.globals?.brand as string | undefined;
      const brand = globalBrand && globalBrand !== "story" ? globalBrand : storyBrand;
      const isBoard = Boolean(context.parameters?.board);
      return (
        <div
          className="ds-root"
          data-brand={brand}
          style={{
            padding: isBoard
              ? "36px 28px 56px"
              : context.parameters?.layout === "fullscreen"
                ? 0
                : 28,
            minHeight: "100vh",
            background: isBoard ? "#FAF7EF" : "var(--ds-bg-canvas)",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    docs: {
      theme: docsTheme,
    },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
    options: {
      storySort: {
        order: [
          "总览",
          ["设计系统博物馆"],
          "Maiden Home",
          [
            "品牌档案",
            "基础规范",
            "基础组件",
            [
              "折叠面板 Accordion",
              "按钮 Button",
              "输入框 Input",
              "标签徽章 Badge",
              "面料色卡 SwatchSelector",
              "数量步进器 QuantityStepper",
            ],
            "电商漏斗页",
          ],
          "Albany Park",
          [
            "品牌档案",
            "基础规范",
            "基础组件",
            [
              "折叠面板 Accordion",
              "按钮 Button",
              "输入框 Input",
              "标签徽章 Badge",
              "面料色卡 SwatchSelector",
              "数量步进器 QuantityStepper",
            ],
            "电商漏斗页",
          ],
          "Cowboy",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "TENWAYS",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Nothing",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Bang & Olufsen",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Away",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Monos",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Tonal",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Speediance",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Byredo",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Diptyque",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Brooklinen",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Parachute",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Fellow",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Baratza",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Wild One",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Fable Pets",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Warby Parker",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Ace & Tate",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Owala",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "S'well",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Material Kitchen",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Misen",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Grown Alchemist",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Dermalogica",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "OLAPLEX",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "K18",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "LEUCHTTURM1917",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
          "Moleskine",
          ["品牌档案", "基础规范", "基础组件", "电商漏斗页"],
        ],
      },
    },
  },
  globalTypes: {
    brand: {
      name: "Brand",
      description: "切换全局品牌 Tokens，或沿用当前 Story 默认品牌",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "story", title: "Story default" },
          { value: "maiden-home", title: "Maiden Home" },
          { value: "albany-park", title: "Albany Park" },
          { value: "cowboy", title: "Cowboy" },
          { value: "tenways", title: "TENWAYS" },
          { value: "nothing", title: "Nothing" },
          { value: "bang-olufsen", title: "Bang & Olufsen" },
          { value: "away", title: "Away" },
          { value: "monos", title: "Monos" },
          { value: "tonal", title: "Tonal" },
          { value: "speediance", title: "Speediance" },
          { value: "byredo", title: "Byredo" },
          { value: "diptyque", title: "Diptyque" },
          { value: "brooklinen", title: "Brooklinen" },
          { value: "parachute", title: "Parachute" },
          { value: "fellow", title: "Fellow" },
          { value: "baratza", title: "Baratza" },
          { value: "wild-one", title: "Wild One" },
          { value: "fable-pets", title: "Fable Pets" },
          { value: "warby-parker", title: "Warby Parker" },
          { value: "ace-and-tate", title: "Ace & Tate" },
          { value: "owala", title: "Owala" },
          { value: "swell", title: "S'well" },
          { value: "material-kitchen", title: "Material Kitchen" },
          { value: "misen", title: "Misen" },
          { value: "grown-alchemist", title: "Grown Alchemist" },
          { value: "dermalogica", title: "Dermalogica" },
          { value: "olaplex", title: "OLAPLEX" },
          { value: "k18", title: "K18" },
          { value: "leuchtturm1917", title: "LEUCHTTURM1917" },
          { value: "moleskine", title: "Moleskine" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { brand: "story" },
};

export default preview;

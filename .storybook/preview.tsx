import React from "react";
import type { Preview } from "@storybook/react";
import { create } from "storybook/internal/theming";
import "../src/styles/base.css";
import "../src/brands/maiden-home/brand.css";
import "../src/brands/albany-park/brand.css";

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
      const brand = (context.parameters?.brand as string) || "maiden-home";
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
        ],
      },
    },
  },
};

export default preview;

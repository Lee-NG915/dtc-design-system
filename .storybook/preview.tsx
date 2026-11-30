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
          "Overview",
          ["Introduction"],
          "Maiden Home",
          [
            "Dossier",
            "Foundations",
            "Primitives",
            [
              "Accordion",
              "Button",
              "Input & FormField",
              "Badge",
              "SwatchSelector",
              "QuantityStepper",
            ],
            "Funnel Pages",
          ],
          "Albany Park",
          [
            "Dossier",
            "Foundations",
            "Primitives",
            [
              "Accordion",
              "Button",
              "Input & FormField",
              "Badge",
              "SwatchSelector",
              "QuantityStepper",
            ],
            "Funnel Pages",
          ],
        ],
      },
    },
  },
};

export default preview;

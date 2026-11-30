import { addons } from "@storybook/manager-api";
import { STORY_MISSING } from "@storybook/core-events";
import { create } from "storybook/internal/theming";

const dtcTheme = create({
  base: "light",
  brandTitle: "DTC Design System",
  brandUrl: "https://e-pig-au-sandbox.netlify.app/au",
  brandTarget: "_blank",

  colorPrimary: "#495133",
  colorSecondary: "#495133",

  appBg: "#F4F0E6",
  appContentBg: "#FAF7EF",
  appPreviewBg: "#FFFFFF",
  appBorderColor: "#E5DFD1",
  appBorderRadius: 8,

  fontBase:
    '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  fontCode: '"SF Mono", ui-monospace, Menlo, monospace',

  textColor: "#1F1F1F",
  textInverseColor: "#FAF7EF",
  textMutedColor: "#666258",

  barTextColor: "#5D5B53",
  barSelectedColor: "#28301C",
  barHoverColor: "#28301C",
  barBg: "#FAF7EF",

  inputBg: "#FFFFFF",
  inputBorder: "#DDD6C6",
  inputTextColor: "#1F1F1F",
  inputBorderRadius: 6,
});

addons.setConfig({
  theme: dtcTheme,
  sidebar: {
    showRoots: true,
  },
});

addons.register("dtc-missing-story-fallback", (api) => {
  api.on(STORY_MISSING, () => {
    api.selectStory("overview-introduction--docs");
  });
});

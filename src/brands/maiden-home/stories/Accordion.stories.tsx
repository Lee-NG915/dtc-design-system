import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "../../../components/primitives";

const meta: Meta<typeof Accordion> = {
  title: "Maiden Home/基础组件/折叠面板 Accordion",
  id: "maiden-home-primitives-accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    brand: "maiden-home",
    docs: {
      description: {
        component:
          "Maiden Home 实测折叠面板（PLP 筛选手风琴与 PDP 57px 配置折叠区）：使用 Maison Neue 字族、极细分割线与 0px 建筑锐角语言。",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  name: "默认折叠",
  args: {
    allowMultiple: false,
    items: [
      {
        id: "craft",
        title: "北卡罗来纳手工工坊工艺",
        defaultOpen: true,
        content:
          "烘干实木框架搭配 8 向手工系弹簧与植物基高回弹海绵，每件均按单制造。",
      },
      {
        id: "dimensions",
        title: "尺寸规格与入户门宽要求",
        content: '整机尺寸 90" 宽 × 38" 深 × 32" 高 · 最小入户门宽需达 28"。',
      },
      {
        id: "delivery",
        title: "白手套入户配送与退换政策",
        content: "包含预约入户摆放及包装清运，提供 30 天退换保障。",
      },
    ],
  },
};

export const PLPFilterMultiple: Story = {
  name: "列表页多项展开",
  args: {
    allowMultiple: true,
    items: [
      { id: "silhouette", title: "沙发款式", defaultOpen: true, content: "标准沙发 · 组合沙发 · 模块化座椅" },
      { id: "material", title: "面料材质（Upholstery）", defaultOpen: true, content: "Performance Linen · Velvet · 头层牛皮" },
    ],
  },
};

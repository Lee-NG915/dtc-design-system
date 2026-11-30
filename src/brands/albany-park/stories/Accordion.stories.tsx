import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "../../../components/primitives";

const meta: Meta<typeof Accordion> = {
  title: "Albany Park/基础组件/折叠面板 Accordion",
  id: "albany-park-primitives-accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    brand: "albany-park",
    docs: {
      description: {
        component:
          "Albany Park 实测折叠面板（PDP 60px 四项标准折叠区：Description / Dimensions / Assembly / Shipping，以及 Footer 折叠栏）。",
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
        id: "box-delivery",
        title: "公寓盒装配送与电梯适配",
        defaultOpen: true,
        content:
          "采用可单人搬运的重型分体包装箱，轻松通过狭窄楼梯间、入户门与城市公寓电梯。",
      },
      {
        id: "factory",
        title: "7 天极速出厂 · 自有工厂直造",
        content:
          "由墨西哥 Baja California 自有工厂制造，配备商用级实木框架与 CertiPUR-US 环保海绵。",
      },
      {
        id: "warranty",
        title: "有限终身质保（Maker's Warranty）",
        content: "针对实木主体框架与模块化金属连接件提供有限终身质保服务。",
      },
    ],
  },
};

export const PLPFilterMultiple: Story = {
  name: "列表页多项展开",
  args: {
    allowMultiple: true,
    items: [
      { id: "collection", title: "产品系列", defaultOpen: true, content: "Kova Box · Kova Pillow · Barton · Lido" },
      { id: "fabric", title: "科技面料（Performance Fabric）", defaultOpen: true, content: "防抓丝绒 · Bouclé 圈圈绒 · 防污机织布" },
    ],
  },
};

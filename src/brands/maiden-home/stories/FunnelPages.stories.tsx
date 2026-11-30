import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  FunnelAccountPortal,
  FunnelCartDrawer,
  FunnelCheckoutForm,
  FunnelCollectionPLP,
  FunnelHomepageHeader,
  FunnelProductPDP,
} from "../../../components/patterns/FunnelTemplates";
import { maidenHomeData } from "../data";

const meta: Meta = {
  title: "Maiden Home/电商漏斗页",
  id: "maiden-home-funnel-pages",
  parameters: { brand: "maiden-home" },
};
export default meta;

export const Homepage: StoryObj = {
  name: "首页导航 Homepage",
  parameters: { layout: "fullscreen" },
  render: () => <FunnelHomepageHeader data={maidenHomeData} />,
};

export const PLP: StoryObj = {
  name: "列表页 PLP",
  render: () => <FunnelCollectionPLP data={maidenHomeData} />,
};

export const PDP: StoryObj = {
  name: "商品详情页 PDP",
  render: () => <FunnelProductPDP data={maidenHomeData} />,
};

export const Cart: StoryObj = {
  name: "购物车抽屉 Cart",
  render: () => <FunnelCartDrawer data={maidenHomeData} />,
};

export const Checkout: StoryObj = {
  name: "结账表单 Checkout",
  render: () => <FunnelCheckoutForm data={maidenHomeData} />,
};

export const Account: StoryObj = {
  name: "会员账户 Account",
  render: () => <FunnelAccountPortal data={maidenHomeData} />,
};

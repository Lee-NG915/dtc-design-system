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
import { albanyParkData } from "../data";

const meta: Meta = {
  title: "Albany Park/电商漏斗页",
  id: "albany-park-funnel-pages",
  parameters: { brand: "albany-park" },
};
export default meta;

export const HomepageLiveTransparentIssue: StoryObj = {
  name: "首页导航（透明叠底对比度实测）",
  parameters: { layout: "fullscreen" },
  render: () => (
    <FunnelHomepageHeader data={albanyParkData} transparentOverlay showAnnouncement />
  ),
};

export const HomepageFixedSolid: StoryObj = {
  name: "首页导航（实底修复对照）",
  parameters: { layout: "fullscreen" },
  render: () => (
    <FunnelHomepageHeader data={albanyParkData} transparentOverlay={false} showAnnouncement />
  ),
};

export const PLP: StoryObj = {
  name: "列表页 PLP",
  render: () => <FunnelCollectionPLP data={albanyParkData} />,
};

export const PDP: StoryObj = {
  name: "商品详情页 PDP",
  render: () => <FunnelProductPDP data={albanyParkData} />,
};

export const Cart: StoryObj = {
  name: "购物车抽屉 Cart",
  render: () => <FunnelCartDrawer data={albanyParkData} />,
};

export const Checkout: StoryObj = {
  name: "结账表单 Checkout",
  render: () => <FunnelCheckoutForm data={albanyParkData} />,
};

export const Account: StoryObj = {
  name: "会员账户 Account",
  render: () => <FunnelAccountPortal data={albanyParkData} />,
};

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { warbyParkerData } from "../data";

const meta: Meta = { title: "Warby Parker/电商漏斗页", id: "warby-parker-funnel-pages", parameters: { brand: "warby-parker" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage · 静态抽象", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={warbyParkerData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "眼镜列表页 PLP · 索引样本", render: () => <FunnelCollectionPLP data={warbyParkerData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 尺寸与证据边界", render: () => <FunnelProductPDP data={warbyParkerData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 非真实加购", render: () => <FunnelCartDrawer data={warbyParkerData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象未提交", render: () => <FunnelCheckoutForm data={warbyParkerData} /> };
export const Account: StoryObj = { name: "账户 Account · 未到达真实账户", render: () => <FunnelAccountPortal data={warbyParkerData} /> };

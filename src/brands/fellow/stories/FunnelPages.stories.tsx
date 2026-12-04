import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { fellowData } from "../data";

const meta: Meta = { title: "Fellow/电商漏斗页", id: "fellow-funnel-pages", parameters: { brand: "fellow" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={fellowData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP · 按冲煮方式选", render: () => <FunnelCollectionPLP data={fellowData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 缺货通知", render: () => <FunnelProductPDP data={fellowData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 抽象演示", render: () => <FunnelCartDrawer data={fellowData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 空车限制", render: () => <FunnelCheckoutForm data={fellowData} /> };
export const Account: StoryObj = { name: "账户 Account · 登录入口", render: () => <FunnelAccountPortal data={fellowData} /> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { baratzaData } from "../data";

const meta: Meta = { title: "Baratza/电商漏斗页", id: "baratza-funnel-pages", parameters: { brand: "baratza" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={baratzaData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP · 研磨方式筛选", render: () => <FunnelCollectionPLP data={baratzaData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 规格与加购", render: () => <FunnelProductPDP data={baratzaData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 抽象演示", render: () => <FunnelCartDrawer data={baratzaData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 空车壳层", render: () => <FunnelCheckoutForm data={baratzaData} /> };
export const Account: StoryObj = { name: "账户 Account · 登录注册", render: () => <FunnelAccountPortal data={baratzaData} /> };

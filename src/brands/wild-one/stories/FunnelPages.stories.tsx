import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { wildOneData } from "../data";

const meta: Meta = { title: "Wild One/电商漏斗页", id: "wild-one-funnel-pages", parameters: { brand: "wild-one" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={wildOneData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={wildOneData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · Oxford Standard", render: () => <FunnelProductPDP data={wildOneData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 变体快照", render: () => <FunnelCartDrawer data={wildOneData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象表单", render: () => <FunnelCheckoutForm data={wildOneData} /> };
export const Account: StoryObj = { name: "账户 Account · 公开登录入口", render: () => <FunnelAccountPortal data={wildOneData} /> };

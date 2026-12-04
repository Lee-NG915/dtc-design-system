import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { aceAndTateData } from "../data";

const meta: Meta = { title: "Ace & Tate/电商漏斗页", id: "ace-and-tate-funnel-pages", parameters: { brand: "ace-and-tate" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={aceAndTateData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "眼镜列表页 PLP", render: () => <FunnelCollectionPLP data={aceAndTateData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 镜片价格分层", render: () => <FunnelProductPDP data={aceAndTateData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · €145 基础单光", render: () => <FunnelCartDrawer data={aceAndTateData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象且未提交", render: () => <FunnelCheckoutForm data={aceAndTateData} /> };
export const Account: StoryObj = { name: "账户 Account · 邮箱登录入口", render: () => <FunnelAccountPortal data={aceAndTateData} /> };

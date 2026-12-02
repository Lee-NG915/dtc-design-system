import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { tenwaysData } from "../data";

const meta: Meta = { title: "TENWAYS/电商漏斗页", id: "tenways-funnel-pages", parameters: { brand: "tenways" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={tenwaysData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={tenwaysData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={tenwaysData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 主商品优先赠品分组", render: () => <FunnelCartDrawer data={tenwaysData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={tenwaysData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={tenwaysData} /> };

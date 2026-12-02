import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { cowboyData } from "../data";

const meta: Meta = { title: "Cowboy/电商漏斗页", id: "cowboy-funnel-pages", parameters: { brand: "cowboy" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={cowboyData} transparentOverlay showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={cowboyData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={cowboyData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={cowboyData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={cowboyData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={cowboyData} /> };

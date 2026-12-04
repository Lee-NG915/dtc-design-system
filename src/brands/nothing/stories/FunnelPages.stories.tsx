import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { nothingData } from "../data";

const meta: Meta = { title: "Nothing/电商漏斗页", id: "nothing-funnel-pages", parameters: { brand: "nothing" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={nothingData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={nothingData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={nothingData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={nothingData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={nothingData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={nothingData} /> };

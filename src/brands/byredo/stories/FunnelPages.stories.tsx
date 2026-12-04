import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { byredoData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Byredo/电商漏斗页", id: "byredo-funnel-pages", parameters: { brand: "byredo" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={byredoData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={byredoData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={byredoData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 抽象", render: () => <FunnelCartDrawer data={byredoData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象", render: () => <FunnelCheckoutForm data={byredoData} /> };
export const Account: StoryObj = { name: "账户 Account · 抽象", render: () => <FunnelAccountPortal data={byredoData} /> };

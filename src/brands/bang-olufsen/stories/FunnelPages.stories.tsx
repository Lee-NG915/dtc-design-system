import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { bangOlufsenData } from "../data";

const meta: Meta = { title: "Bang & Olufsen/电商漏斗页", id: "bang-olufsen-funnel-pages", parameters: { brand: "bang-olufsen" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={bangOlufsenData} transparentOverlay showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={bangOlufsenData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={bangOlufsenData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={bangOlufsenData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={bangOlufsenData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={bangOlufsenData} /> };

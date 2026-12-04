import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { monosData } from "../data";

const meta: Meta = { title: "Monos/电商漏斗页", id: "monos-funnel-pages", parameters: { brand: "monos" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={monosData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={monosData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={monosData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={monosData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={monosData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={monosData} /> };

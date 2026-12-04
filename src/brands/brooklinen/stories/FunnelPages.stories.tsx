import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelHomepageHeader, FunnelCollectionPLP, FunnelProductPDP, FunnelCartDrawer, FunnelCheckoutForm, FunnelAccountPortal } from "../../../components/patterns/FunnelTemplates";
import { brooklinenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Brooklinen/电商漏斗页", id: "brooklinen-funnel-pages", parameters: { brand: "brooklinen" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={brooklinenData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={brooklinenData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={brooklinenData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={brooklinenData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={brooklinenData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={brooklinenData} /> };

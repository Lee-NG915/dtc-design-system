import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { tonalData } from "../data";

const meta: Meta = { title: "Tonal/电商漏斗页", id: "tonal-funnel-pages", parameters: { brand: "tonal" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={tonalData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "配件列表页 PLP", render: () => <FunnelCollectionPLP data={tonalData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 配件会员安装", render: () => <FunnelProductPDP data={tonalData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 成本拆分", render: () => <FunnelCartDrawer data={tonalData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={tonalData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={tonalData} /> };

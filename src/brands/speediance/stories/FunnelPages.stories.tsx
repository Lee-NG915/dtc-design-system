import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { speedianceData } from "../data";

const meta: Meta = { title: "Speediance/电商漏斗页", id: "speediance-funnel-pages", parameters: { brand: "speediance" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={speedianceData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 Store / PLP", render: () => <FunnelCollectionPLP data={speedianceData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · 套餐与 Care", render: () => <FunnelProductPDP data={speedianceData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 主商品优先赠品分组", render: () => <FunnelCartDrawer data={speedianceData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={speedianceData} /> };
export const Account: StoryObj = { name: "账户 Account · 验证边界", render: () => <FunnelAccountPortal data={speedianceData} /> };

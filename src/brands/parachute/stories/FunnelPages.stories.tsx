import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelHomepageHeader, FunnelCollectionPLP, FunnelProductPDP, FunnelCartDrawer, FunnelCheckoutForm, FunnelAccountPortal } from "../../../components/patterns/FunnelTemplates";
import { parachuteData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Parachute/电商漏斗页", id: "parachute-funnel-pages", parameters: { brand: "parachute" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={parachuteData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={parachuteData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={parachuteData} /> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <FunnelCartDrawer data={parachuteData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <FunnelCheckoutForm data={parachuteData} /> };
export const Account: StoryObj = { name: "账户 Account", render: () => <FunnelAccountPortal data={parachuteData} /> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { diptyqueData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Diptyque/电商漏斗页", id: "diptyque-funnel-pages", parameters: { brand: "diptyque" } };
export default meta;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={diptyqueData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <FunnelCollectionPLP data={diptyqueData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <FunnelProductPDP data={diptyqueData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 抽象", render: () => <FunnelCartDrawer data={diptyqueData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象", render: () => <FunnelCheckoutForm data={diptyqueData} /> };
export const Account: StoryObj = { name: "账户 Account · 抽象", render: () => <FunnelAccountPortal data={diptyqueData} /> };

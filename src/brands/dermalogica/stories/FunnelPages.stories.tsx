import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { dermalogicaData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Dermalogica/电商漏斗页", id: "dermalogica-funnel-pages", parameters: { brand: "dermalogica" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">B 级 · 容量与访问限制</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={dermalogicaData} /><Note>移动首访被欢迎礼与 Cookie 遮挡；桌面 promo hero 不能外推所有会话。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={dermalogicaData} /><Note>Cleansers 分类有价格、肤质与 franchise 筛选；PLP 最高价不是固定 SKU 价格。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={dermalogicaData} /><Note>8.4 oz / 250mL / USD 49；订阅同价并附免运和礼物。功效是官网自述。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={dermalogicaData} /><Note>Your cart is empty；没有真实商品、运费或优惠验证。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Checkout unavailable in empty session"><p>空车直达最终回到首页。</p><Note>无地址、配送、支付或订单成功证据。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <div><FunnelAccountPortal data={dermalogicaData} /><Note>公开账户页有 Email/Password 与 Create account；未提交任何凭据。</Note></div> };

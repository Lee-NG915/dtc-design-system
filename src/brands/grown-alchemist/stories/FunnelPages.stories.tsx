import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { grownAlchemistData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Grown Alchemist/电商漏斗页", id: "grown-alchemist-funnel-pages", parameters: { brand: "grown-alchemist" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">B 级 · 容量与访问限制</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={grownAlchemistData} /><Note>原首屏有 25% off、礼赠承诺与重复 shipping banner；本故事只抽象导航与品牌名。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={grownAlchemistData} /><Note>27 products 与 $38 洁面卡可见；cookie 遮挡限制完整列表检查。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={grownAlchemistData} /><Note>200ml / $38 one-time；订阅 15% 为 $32.30。功效为官网自述，未做皮肤测试。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={grownAlchemistData} /><Note>空车抽屉显示 TOTAL USD 0；未添加商品，未验证运费或优惠。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Checkout unavailable in empty session"><p>空车直达最终回首页。</p><Note>本故事不提供虚构地址、物流、折扣或支付字段。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <Status title="Account host not captured"><p>account/login 跳转到不在白名单内的 shopify.com 登录域。</p><Note>没有登录字段截图，也没有提交凭据；不得据此判断账户服务不可用。</Note></Status> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { k18Data } from "../data";
import "../brand.css";

const meta: Meta = { title: "K18/电商漏斗页", id: "k18-funnel-pages", parameters: { brand: "k18" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">B 级 · 公开证据抽象</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={k18Data} /><Note>首页强调 limited-edition mini sets、Holiday sets from $24 与 free returns；套装 $75 不等于 50mL 单品。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={k18Data} /><Note>移动 PLP 被 FutureIQ 首购 10% 邮箱弹窗遮挡；ADD TO BAG 不代表库存或购买成功。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={k18Data} /><Note>50mL $75；订阅当前 $67.50，角标 Save up to 15%；4 分钟免洗步骤为官网说明。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={k18Data} /><Note>空袋与 $50 免运提示；没有真实商品或订单金额。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Checkout redirected to homepage"><p>空车直访最终回首页。</p><Note>本故事只展示状态，不提供虚构地址、配送、支付或订单字段。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <div><FunnelAccountPortal data={k18Data} /><Note>移动 Sign in 可见；桌面出现 connection verification 边界且图片 rejected。未提交真实凭据。</Note></div> };

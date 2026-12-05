import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { leuchtturm1917Data } from "../data";
import "../brand.css";

const meta: Meta = { title: "LEUCHTTURM1917/电商漏斗页", id: "leuchtturm1917-funnel-pages", parameters: { brand: "leuchtturm1917" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">C 级 · 公开证据抽象</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;

export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={leuchtturm1917Data} /><Note>原首屏存在促销与 cookie 遮挡；本故事只抽象导航和品牌名。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={leuchtturm1917Data} /><Note>固定 SKU 样本；不扩展到其他尺寸、价格或库存。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={leuchtturm1917Data} /><Note>EUR 24.50 为 2026-12-05 含 VAT 快照；按钮可交互不等于真实加购。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={leuchtturm1917Data} /><Note>空车状态；EU 法定保障图不是品牌额外商业保修。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Empty cart · no payment form"><p>有效空车入口仍为 Shopping cart。</p><Note>本故事仅展示公开字段结构，未连接物流、税费或支付。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <div><FunnelAccountPortal data={leuchtturm1917Data} /><Note>登录与注册入口已采集；没有提交真实凭据或订单查询。</Note></div> };

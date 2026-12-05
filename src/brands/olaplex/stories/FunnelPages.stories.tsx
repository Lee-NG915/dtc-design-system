import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { olaplexData } from "../data";
import "../brand.css";

const meta: Meta = { title: "OLAPLEX/电商漏斗页", id: "olaplex-funnel-pages", parameters: { brand: "olaplex" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">B 级 · 公开证据抽象</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={olaplexData} /><Note>原首页是节日 campaign，最高 30% 套装活动与免运/赠礼码并存；这里只抽象导航。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={olaplexData} /><Note>PLP $34–$68 是规格区间，不能替代 100mL PDP 当前 $34；移动首访有 Cookie 遮挡。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={olaplexData} /><Note>100mL $34、订阅 $30.60、3 分钟洗前；无明确库存文案，不把按钮当订单成功。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={olaplexData} /><Note>Your Cart is Empty；推荐商品 ADD 不属于已加购内容。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Checkout redirected to homepage"><p>空车直访最终回首页。</p><Note>没有地址、运费、支付或订单字段；本故事只呈现状态。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <div><FunnelAccountPortal data={olaplexData} /><Note>Email/Password、Create account 和专业入口可见；未提交真实凭据。</Note></div> };

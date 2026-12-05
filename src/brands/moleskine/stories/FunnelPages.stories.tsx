import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelAccountPortal, FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { moleskineData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Moleskine/电商漏斗页", id: "moleskine-funnel-pages", parameters: { brand: "moleskine" } };
export default meta;
const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const Status = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 16 }}><Badge tone="neutral">C 级 · 公开证据抽象</Badge><h2 style={{ margin: 0 }}>{title}</h2>{children}</section>;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <div><FunnelHomepageHeader data={moleskineData} /><Note>美国英文首页有会员与 cookie 遮挡；这里只抽象导航，不把桌面弹窗外推给所有移动会话。</Note></div> };
export const PLP: StoryObj = { name: "列表页 PLP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={moleskineData} /><Note>Sapphire 当前可加购，黑色同尺寸/内页显示 Sold Out；不把两者状态混写。</Note></div> };
export const PDP: StoryObj = { name: "商品详情页 PDP", render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={moleskineData} /><Note>USD 26 为固定 Sapphire / Large / Dotted 快照；Add to bag 不代表真实库存或购买成功。</Note></div> };
export const Cart: StoryObj = { name: "购物车 Cart", render: () => <div><FunnelCartDrawer data={moleskineData} /><Note>空袋状态；USD 75 免运门槛不是所有市场、所有订单的最终承诺。</Note></div> };
export const Checkout: StoryObj = { name: "结账 Checkout", render: () => <Status title="Checkout → empty cart"><p>无商品会话直达 checkout 最终回到 cart。</p><Note>这里只展示状态，不提供虚构地址、运费或支付表单。</Note></Status> };
export const Account: StoryObj = { name: "账户 Account", render: () => <div><FunnelAccountPortal data={moleskineData} /><Note>登录、新客和无需注册订单查询入口可见；未提交账号或订单信息。</Note></div> };

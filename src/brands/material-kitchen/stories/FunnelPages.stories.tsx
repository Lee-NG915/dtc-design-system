import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { materialKitchenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Material Kitchen/电商漏斗页", id: "material-kitchen-funnel-pages", parameters: { brand: "material-kitchen" } };
export default meta;

const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const StatusPage = ({ title, route, children }: { title: string; route: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 18 }}>
  <Badge tone="inverse">C 级 · 跨市场 / 不完整漏斗</Badge><h2 style={{ margin: 0, fontFamily: "var(--ds-font-display)" }}>{title}</h2><code>{route}</code>{children}
</section>;

export const Homepage: StoryObj = {
  name: "首页 Homepage · 导航抽象",
  parameters: { layout: "fullscreen" },
  render: () => <div><FunnelHomepageHeader data={materialKitchenData} transparentOverlay={false} showAnnouncement /><Note>原首屏为 Thought of you / MK Free Set / Shop MK Free Set，不是刀具 hero。本故事只抽象导航，未复刻图片，也不推断转化。</Note></div>,
};
export const PLP: StoryObj = {
  name: "列表页 PLP · 单刀与套装分标",
  render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={materialKitchenData} /><Note>价格为 2026-12-05 Knives PLP DOM 快照；套装内容未核。桌面条目首卡有空白图，移动首屏不含 Quick Add；不以本地抽象替代这些可见状态。</Note></div>,
};
export const PDP: StoryObj = {
  name: "商品详情页 PDP · Cool Neutral $105",
  render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={materialKitchenData} /><Note>本地组件可交互不等于原站加购。库存、ISO 币种、配送/退换/质保全文和实物性能未验证；移动首屏的数量控件不可见，但原站 DOM 有数量输入。</Note></div>,
};
export const Cart: StoryObj = {
  name: "购物车 Cart · 空车证据",
  render: () => <StatusPage title="Cart 0 · empty state" route="/cart"><p>$100 left for free shipping</p><p>Shipping, taxes, &amp; promos calculated at checkout</p><Badge tone="neutral">Checkout $0 · 非真实订单</Badge><Note>没有添加商品；大片空白与 $0 CTA 仅为当次空车状态，不证明运费、库存或支付可用。</Note></StatusPage>,
};
export const Checkout: StoryObj = {
  name: "结账 Checkout · 回首页",
  render: () => <StatusPage title="Checkout not captured" route="/checkout → /"><p>空车直访双端均回到 Material 首页；两张原始图已 rejected，未进入公开证据。</p><Note>这里只呈现状态，不提供虚构地址或支付表单。最终运费、税费、折扣与支付均未验证。</Note></StatusPage>,
};
export const Account: StoryObj = {
  name: "账户 Account · host 边界停止",
  render: () => <StatusPage title="Account · capture stopped at host boundary" route="/account/login → shopify.com/authentication/..."><p>最终 host 不在 manifest 白名单，双端均 error 且没有截图。</p><Note>登录字段与机制未知；未提交凭据。这里不伪造邮箱密码或验证码表单，也不声称账户服务不可用。</Note></StatusPage>,
};

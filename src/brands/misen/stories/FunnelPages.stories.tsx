import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../../components/primitives";
import { FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { misenData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Misen/电商漏斗页", id: "misen-funnel-pages", parameters: { brand: "misen" } };
export default meta;

const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const StatusPage = ({ title, route, children }: { title: string; route: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 18 }}>
  <Badge tone="inverse">C 级 · JPY / 不完整漏斗</Badge><h2 style={{ margin: 0, fontFamily: "var(--ds-font-display)" }}>{title}</h2><code>{route}</code>{children}
</section>;

export const Homepage: StoryObj = {
  name: "首页 Homepage · 导航抽象",
  parameters: { layout: "fullscreen" },
  render: () => <div><FunnelHomepageHeader data={misenData} transparentOverlay={false} showAnnouncement /><Note>原首屏为 25% Off Sitewide 与 SHOP NOW，JPY 选择器是跨市场边界的一部分。本故事只抽象导航，不复刻主图或推断转化。</Note></div>,
};
export const PLP: StoryObj = {
  name: "列表页 PLP · Shop All 刀具摘录",
  render: () => <div style={{ display: "grid", gap: 16 }}><FunnelCollectionPLP data={misenData} /><Note>原页是 405 items 全品集合；这里只摘录 DOM 中的刀具样本，不复刻首屏排序。其他锅具、收纳和餐具套装不得用于厨刀价差。</Note></div>,
};
export const PDP: StoryObj = {
  name: "商品详情页 PDP · Blue ¥15,225",
  render: () => <div style={{ display: "grid", gap: 16 }}><FunnelProductPDP data={misenData} /><Note>本地组件可交互不等于原站加购。移动首屏未显示价格/CTA；库存、完整护理、配送/退换/质保与实物性能未验证。黑字蓝底是可访问性治理，不是原站白字组合。</Note></div>,
};
export const Cart: StoryObj = {
  name: "购物车 Cart · 空车证据",
  render: () => <StatusPage title="Your cart is empty" route="/cart"><Badge tone="neutral">CONTINUE SHOPPING</Badge><p>没有添加商品；桌面页脚可见 Returns &amp; Exchanges / Warranty，移动 Support 为折叠入口。</p><Note>链接存在不代表完整政策已采集；不验证价格、库存、运费、税费或支付。</Note></StatusPage>,
};
export const Checkout: StoryObj = {
  name: "结账 Checkout · 回首页",
  render: () => <StatusPage title="Checkout not captured" route="/checkout → /"><p>空车直访双端均回到 Misen 首页促销；两张原始图已 rejected，未进入公开证据。</p><Note>这里只呈现状态，不提供虚构地址或支付表单。最终运费、税费、折扣与支付均未验证。</Note></StatusPage>,
};
export const Account: StoryObj = {
  name: "账户 Account · expectedHost 边界",
  render: () => <StatusPage title="Account · expectedHost mismatch" route="/account/login → account.misen.com/authentication/login"><p>最终 host 在 allowHosts，但与默认 expectedHost misen.com 不同；双端 error 且没有截图。</p><Note>登录字段与机制未知；未提交凭据。不伪造登录表单，也不把校验边界说成账户服务不可用。</Note></StatusPage>,
};

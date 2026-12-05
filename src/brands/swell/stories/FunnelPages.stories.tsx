import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge, Button } from "../../../components/primitives";
import { swellData, swellHomeProducts } from "../data";
import "../brand.css";

const meta: Meta = { title: "S'well/电商漏斗页", id: "swell-funnel-pages", parameters: { brand: "swell" } };
export default meta;

const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const NotCollected = ({ page, route, direct429 = false }: { page: string; route: string; direct429?: boolean }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 18 }}><Badge tone="inverse">C 级 · 未采集</Badge><h2 style={{ margin: 0, fontFamily: "var(--ds-font-display)" }}>{page} · not collected</h2><code>{route}</code><p>{direct429 ? "该候选 PDP 的正常 HTTPS 预检返回 HTTP 429 / local_rate_limited。" : "候选 PDP 预检返回 429 后停止，本页没有发起采集。"}</p><Note>没有双端截图、computed CSS、库存、表单或政策正文。本地状态页不是原站界面。</Note></section>;

export const Homepage: StoryObj = {
  name: "首页 Homepage · 静态文本证据",
  parameters: { layout: "fullscreen" },
  render: () => <div style={{ padding: 28, display: "grid", gap: 24 }}>
    <Note>证据来自 HTTP 200 首页静态 HTML；没有视觉接受或 computed CSS。英文页面、$ 标价与 USD 脚本配置不等于已验证最终结账市场。</Note>
    <nav aria-label="S'well 首页文本导航" style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}><strong>S'WELL</strong>{swellData.navItems.map(item => <span key={item}>{item}</span>)}</nav>
    <section style={{ border: "1px solid var(--ds-border-strong)", padding: 28 }}><Badge tone="neutral">首页文本 · 非 PDP</Badge><h2 style={{ fontFamily: "var(--ds-font-display)", fontSize: 34 }}>{swellHomeProducts[0].name}</h2><p>{swellHomeProducts[0].copy}</p><Button variant="solid">SHOP NOW</Button><p><strong>价格 / 变体 / 库存 / 杯盖机制：</strong>未采集</p></section>
    <section><h3>首页其他商品 · 不参与 Original Bottle 比价</h3>{swellHomeProducts.slice(1).map(product => <article key={product.id} style={{ padding: "14px 0", borderBottom: "1px solid var(--ds-border-subtle)" }}><strong>{product.name}</strong><div>{product.price} · {product.copy}</div></article>)}</section>
    <section><strong>FREE SHIPPING on orders over $30 (See Details)</strong><p>Shipping & Returns / Warranty 仅为首页入口；具体条款未采集。</p></section>
  </div>,
};

export const PLP: StoryObj = { name: "列表页 PLP · 未采集", render: () => <NotCollected page="Original Bottles PLP" route="/collections/original-bottles" /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · HTTP 429", render: () => <NotCollected page="Glass Original Bottle 18oz" route="/products/glass-original-bottle-18oz" direct429 /> };
export const Cart: StoryObj = { name: "购物车 Cart · 未采集", render: () => <NotCollected page="Cart" route="/cart" /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 未采集", render: () => <NotCollected page="Checkout" route="/checkout" /> };
export const Account: StoryObj = { name: "账户 Account · 未采集", render: () => <NotCollected page="Account" route="/account/login" /> };

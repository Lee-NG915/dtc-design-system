import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge, Button } from "../../../components/primitives";
import { owalaData } from "../data";
import "../brand.css";

const meta: Meta = { title: "Owala/电商漏斗页", id: "owala-funnel-pages", parameters: { brand: "owala" } };
export default meta;

const Note = ({ children }: { children: React.ReactNode }) => <p role="note" style={{ padding: 12, background: "var(--ds-bg-subtle)", borderLeft: "4px solid var(--ds-bg-accent)", lineHeight: 1.6 }}>{children}</p>;
const StatusPage = ({ title, route, children }: { title: string; route: string; children: React.ReactNode }) => <section className="ds-card" style={{ maxWidth: 760, margin: "0 auto", padding: 28, display: "grid", gap: 18 }}>
  <Badge tone="inverse">C 级 · 受限证据</Badge><h2 style={{ margin: 0, fontFamily: "var(--ds-font-display)" }}>{title}</h2><code>{route}</code>{children}
</section>;

export const Homepage: StoryObj = {
  name: "首页 Homepage · 首访弹窗",
  parameters: { layout: "fullscreen" },
  render: () => <div style={{ padding: 28, display: "grid", gap: 24 }}>
    <nav aria-label="Owala 本地摘要导航" style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}><strong>OWALA</strong>{owalaData.navItems.map(item => <span key={item}>{item}</span>)}<Badge tone="neutral">Cart · empty</Badge></nav>
    <section style={{ padding: "48px 28px", background: "#855763", color: "#FFF", borderRadius: 6 }}><div style={{ maxWidth: 660, fontFamily: "var(--ds-font-display)", fontSize: 44, lineHeight: 1.05 }}>The thought that really counts.</div><p>Give one-of-a-kind Owalas with engraving and color printing.</p><Button variant="outline" style={{ color: "#FFF", background: "transparent", borderColor: "#FFF" }}>Customize Now</Button></section>
    <Note>原首页样本未检出可见 H1；这里用大标题样式还原文案，不断言原站语义。桌面首访实际出现 Update location?，移动首访出现 Privacy & Cookies；未点击 United States。</Note>
  </div>,
};

export const PLP: StoryObj = {
  name: "列表页 PLP · 四个可见样本",
  render: () => <section style={{ display: "grid", gap: 20 }}><div><h2 style={{ margin: 0 }}>All · 461 Results</h2><p>Sort / Price / Features / Material / Product Type / Color / Hide Out of Stock</p></div><Note>Japan 区域会话中的 `$` 页面标价；脚本配置 USD，但最终结算币种未核实。以下仅为 PLP DOM 样本，不代表有效 PDP 或下单成功。</Note><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 16 }}>{owalaData.products.map(product => <article className="ds-card" key={product.id} style={{ padding: 18, display: "grid", gap: 10 }}><Badge tone={product.tag.includes("-20%") ? "sale" : "neutral"}>{product.tag}</Badge><strong>{product.name}</strong><span>{product.price}</span><small>{product.leadTime}</small><Button variant="underline">查看详情 · 本地无有效 PDP</Button></article>)}</div></section>,
};

export const PDP: StoryObj = { name: "商品详情页 PDP · 区域不可用", render: () => <StatusPage title="Not available in your region" route="/ja-jp/products/freesip-twist"><p>指定 FreeSip Twist 候选没有可见商品购买区。可见 Homepage / Shop All Products 两个返回入口。</p><Note>推荐卡与价格不属于 Twist PDP；杯盖、饮用方式、价格、变体、库存、保温与防漏均未知。</Note><Button variant="outline">Homepage</Button><Button variant="ghost">Shop All Products</Button></StatusPage> };
export const Cart: StoryObj = { name: "购物车 Cart · 空车", render: () => <StatusPage title="Your cart is empty" route="/ja-jp/cart"><p>Taxes and shipping calculated at checkout</p><div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{owalaData.cart.includedItems?.map(item => <Button key={item} variant="outline">{item}</Button>)}</div><Note>没有添加商品；不能验证价格、运费、税费、配送或退换。</Note></StatusPage> };
export const Checkout: StoryObj = { name: "结账 Checkout · 区域不可用", render: () => <StatusPage title="Not available in your region" route="/ja-jp/checkout"><p>空 checkout 双端没有真实结账表单；原始重复截图已 rejected，未进入公开证据。</p><Note>这里仅复现状态文本，不是支付或地址表单，不代表结账功能验收。</Note></StatusPage> };
export const Account: StoryObj = { name: "账户 Account · 重定向后未采集", render: () => <StatusPage title="Account · capture stopped at host boundary" route="/account/login → my.owalalife.com/authentication/login"><p>目标 host 不在 manifest 白名单，采集器在双端均报错且没有截图。</p><Note>登录字段与机制未知；未提交任何凭据。本次记录止于重定向，账户表单未采集。</Note></StatusPage> };

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, Input } from "../../../components/primitives";
import { FunnelCartDrawer, FunnelCheckoutForm, FunnelCollectionPLP, FunnelHomepageHeader, FunnelProductPDP } from "../../../components/patterns/FunnelTemplates";
import { fablePetsData } from "../data";

const meta: Meta = { title: "Fable Pets/电商漏斗页", id: "fable-pets-funnel-pages", parameters: { brand: "fable-pets" } };
export default meta;
export const Homepage: StoryObj = { name: "首页 Homepage", parameters: { layout: "fullscreen" }, render: () => <FunnelHomepageHeader data={fablePetsData} transparentOverlay={false} showAnnouncement /> };
export const PLP: StoryObj = { name: "列表页 PLP · 宠物属性筛选", render: () => <FunnelCollectionPLP data={fablePetsData} /> };
export const PDP: StoryObj = { name: "商品详情页 PDP · Blush M", render: () => <FunnelProductPDP data={fablePetsData} /> };
export const Cart: StoryObj = { name: "购物车 Cart · 变体快照", render: () => <FunnelCartDrawer data={fablePetsData} /> };
export const Checkout: StoryObj = { name: "结账 Checkout · 抽象表单", render: () => <FunnelCheckoutForm data={fablePetsData} /> };
export const Account: StoryObj = {
  name: "账户 Account · 邮箱密码登录",
  render: () => <div style={{ maxWidth: 520, margin: "0 auto" }}><section className="ds-card" style={{ padding: 24, display: "grid", gap: 16 }}>
    <div><h2 style={{ margin: 0, fontFamily: "var(--ds-font-display)" }}>Login · Fable</h2><p style={{ margin: "6px 0 0", color: "var(--ds-text-muted)" }}>公开主站账户页实测为邮箱 + 密码，并含 Reset password 入口。</p></div>
    <Input label="Email address" type="email" placeholder="仅演示，不输入真实邮箱" />
    <Input label="Password" type="password" placeholder="仅演示，不输入真实密码" />
    <Button variant="solid" fullWidth>Log in</Button>
    <Button variant="underline">Reset password</Button>
    <p style={{ margin: 0, fontSize: 12, color: "var(--ds-text-muted)" }}>不复用共享模板的“一次性邮箱验证码”假设；未提交任何凭据。</p>
  </section></div>,
};

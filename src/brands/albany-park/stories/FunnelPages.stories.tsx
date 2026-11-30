import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  FunnelAccountPortal,
  FunnelCartDrawer,
  FunnelCheckoutForm,
  FunnelCollectionPLP,
  FunnelHomepageHeader,
  FunnelProductPDP,
} from "../../../components/patterns/FunnelTemplates";
import { albanyParkData } from "../data";

const meta: Meta = {
  title: "Albany Park/Funnel Pages",
  parameters: { brand: "albany-park" },
};
export default meta;

export const HomepageLiveTransparentIssue: StoryObj = {
  name: "Homepage · Live Transparent (对比度问题)",
  parameters: { layout: "fullscreen" },
  render: () => (
    <FunnelHomepageHeader data={albanyParkData} transparentOverlay showAnnouncement />
  ),
};

export const HomepageFixedSolid: StoryObj = {
  name: "Homepage · Solid Header (修复对照)",
  parameters: { layout: "fullscreen" },
  render: () => (
    <FunnelHomepageHeader data={albanyParkData} transparentOverlay={false} showAnnouncement />
  ),
};

export const PLP: StoryObj = {
  render: () => <FunnelCollectionPLP data={albanyParkData} />,
};

export const PDP: StoryObj = {
  render: () => <FunnelProductPDP data={albanyParkData} />,
};

export const Cart: StoryObj = {
  render: () => <FunnelCartDrawer data={albanyParkData} />,
};

export const Checkout: StoryObj = {
  render: () => <FunnelCheckoutForm data={albanyParkData} />,
};

export const Account: StoryObj = {
  render: () => <FunnelAccountPortal data={albanyParkData} />,
};

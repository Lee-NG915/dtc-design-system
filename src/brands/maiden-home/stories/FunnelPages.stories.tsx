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
import { maidenHomeData } from "../data";

const meta: Meta = {
  title: "Maiden Home/Funnel Pages",
  parameters: { brand: "maiden-home" },
};
export default meta;

export const Homepage: StoryObj = {
  parameters: { layout: "fullscreen" },
  render: () => <FunnelHomepageHeader data={maidenHomeData} />,
};

export const PLP: StoryObj = {
  render: () => <FunnelCollectionPLP data={maidenHomeData} />,
};

export const PDP: StoryObj = {
  render: () => <FunnelProductPDP data={maidenHomeData} />,
};

export const Cart: StoryObj = {
  render: () => <FunnelCartDrawer data={maidenHomeData} />,
};

export const Checkout: StoryObj = {
  render: () => <FunnelCheckoutForm data={maidenHomeData} />,
};

export const Account: StoryObj = {
  render: () => <FunnelAccountPortal data={maidenHomeData} />,
};

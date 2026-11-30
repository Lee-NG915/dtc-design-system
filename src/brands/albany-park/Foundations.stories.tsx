import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";

const meta: Meta = {
  title: "Albany Park/Foundations",
  parameters: {
    brand: "albany-park",
    board: true,
    layout: "fullscreen",
  },
};
export default meta;

export const DesignSystemSpecimen: StoryObj = {
  name: "Design System Board",
  render: () => (
    <DesignSystemBoard
      brandName="Albany Park"
      subtitle="Warm modern modular seating · Verified across Homepage, PLP, PDP, Cart & Account"
      metaTags={["Shopify Plus", "$1,500–$5,400+", "Neue Montreal + Open Sans", "2px Swatch · 4px CTA"]}
      accentBg="#E2D8C7"
      accentInk="#2A2A2A"
      specimenFontFamily='"Neue Montreal Light", "Helvetica Neue", Helvetica, Arial, sans-serif'
      fontFamiliesLabel="Neue Montreal / Open Sans"
      fontWeightsLabel="Weights 300 · 400"
      colors={[
        { name: "Canvas White", hex: "#FFFFFF" },
        { name: "Warm Oat", hex: "#F4F3EE" },
        { name: "Warm Sand", hex: "#E2D8C7" },
        { name: "Border Silver", hex: "#BFC0C0" },
        { name: "PLP Sale", hex: "#A65A3A" },
        { name: "PDP Sale", hex: "#A1371D" },
        { name: "Sale Brown", hex: "#786554" },
        { name: "Primary Ink", hex: "#2A2A2A" },
      ]}
      typeScale={[
        {
          label: "Display",
          size: "40px",
          weight: 400,
          lineHeight: "44px",
          fontFamily: '"Neue Montreal Light", Helvetica, Arial, sans-serif',
          sample: "Meet Kova",
        },
        {
          label: "PDP Title (h1)",
          size: "24px",
          weight: 400,
          lineHeight: "29px",
          fontFamily: '"Neue Montreal Light", Helvetica, Arial, sans-serif',
          sample: "Barton Chaise Sectional",
        },
        {
          label: "PDP Primary CTA",
          size: "20px",
          weight: 400,
          lineHeight: "24px",
          fontFamily: '"Open Sans Regular", "Open Sans", Arial, sans-serif',
          sample: "Add to cart · Built in 7 Days",
        },
        {
          label: "Body & Accordion",
          size: "16px",
          weight: 400,
          lineHeight: "24px",
          fontFamily: '"Open Sans Regular", "Open Sans", Arial, sans-serif',
          sample: "Description · Dimensions · Assembly Instructions · Shipping & Returns",
        },
      ]}
      radii={[
        { label: "Swatch Square", value: "2px" },
        { label: "CTA & Input", value: "4px" },
        { label: "Sticky CTA", value: "35px" },
      ]}
      spacings={[
        { label: "Swatch", px: 30 },
        { label: "Search", px: 45 },
        { label: "Accordion", px: 60 },
        { label: "Add CTA", px: 63 },
        { label: "Header", px: 89 },
      ]}
    />
  ),
};

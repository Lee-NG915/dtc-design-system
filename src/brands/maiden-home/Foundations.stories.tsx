import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DesignSystemBoard } from "../../shared/DesignSystemBoard";

const meta: Meta = {
  title: "Maiden Home/Foundations",
  parameters: {
    brand: "maiden-home",
    board: true,
    layout: "fullscreen",
  },
};
export default meta;

export const DesignSystemSpecimen: StoryObj = {
  name: "Design System Board",
  render: () => (
    <DesignSystemBoard
      brandName="Maiden Home"
      subtitle="Architectural minimalism · Monochromatic gallery palette with 0px sharp geometry across 5 verified funnel pages"
      metaTags={["Shopify Plus", "$2,800–$8,850+", "Maison Neue", "0px Sharp"]}
      accentBg="#F0F0E1"
      accentInk="#1F1F1F"
      specimenFontFamily='"Maison Neue", "Helvetica Neue", Helvetica, Arial, sans-serif'
      fontFamiliesLabel="Maison Neue / ABC Whyte"
      fontWeightsLabel="Weights 400 · 600 · 700"
      colors={[
        { name: "Canvas White", hex: "#FFFFFF" },
        { name: "Ivory Light", hex: "#F9F9F3" },
        { name: "Primary Ivory", hex: "#F0F0E1" },
        { name: "Taupe Light", hex: "#A4998C" },
        { name: "Taupe Dark", hex: "#7A6A57" },
        { name: "Slate Accent", hex: "#303B43" },
        { name: "Body Ink", hex: "#333333" },
        { name: "Pure Black", hex: "#000000" },
      ]}
      typeScale={[
        {
          label: "PDP Title (h1)",
          size: "24px",
          weight: 400,
          lineHeight: "36px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "The Varick Sofa — Mohair Mink",
        },
        {
          label: "Section Heading",
          size: "18px",
          weight: 400,
          lineHeight: "27px",
          letterSpacing: "0.72px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "The Dining Edit · Handcrafted in North Carolina",
        },
        {
          label: "Body & Config",
          size: "16px",
          weight: 400,
          lineHeight: "26px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "DEPTH & SIZE · Classic / 100\" Width · Mohair Mink",
        },
        {
          label: "Primary CTA",
          size: "14px",
          weight: 600,
          lineHeight: "21px",
          letterSpacing: "0.56px",
          fontFamily: '"Maison Neue", "Helvetica Neue", Arial, sans-serif',
          sample: "Add to Cart $8,850 · Customize from $3,925",
        },
      ]}
      radii={[
        { label: "Button & Card", value: "0px" },
        { label: "Input & Popup", value: "0px" },
        { label: "Swatch Pill", value: "40px" },
      ]}
      spacings={[
        { label: "Input", px: 41 },
        { label: "CTA", px: 47 },
        { label: "Row", px: 57 },
        { label: "Header", px: 72 },
      ]}
    />
  ),
};

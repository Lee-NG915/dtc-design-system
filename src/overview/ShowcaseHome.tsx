import React from "react";

interface BrandCardItem {
  name: string;
  tagline: string;
  platform: string;
  priceTier: string;
  fontDisplay: string;
  fontLabel: string;
  canvasBg: string;
  inkColor: string;
  radiusLabel: string;
  swatches: string[];
  storyHref: string;
}

const BRANDS: BrandCardItem[] = [
  {
    name: "Maiden Home",
    tagline: "Architectural minimalism · Made-to-order North Carolina furniture",
    platform: "Shopify Plus",
    priceTier: "$2,800 – $8,000+",
    fontDisplay: '"Maison Neue", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontLabel: "Maison Neue · 400 / 600",
    canvasBg: "#F9F9F3",
    inkColor: "#111111",
    radiusLabel: "0px Sharp",
    swatches: ["#FFFFFF", "#F9F9F3", "#F0F0E1", "#A4998C", "#7A6A57", "#303B43", "#000000"],
    storyHref: "?path=/story/maiden-home-foundations--design-system-board",
  },
  {
    name: "Albany Park",
    tagline: "Warm modern modular sofas · Built in 7 days, box-delivered",
    platform: "Shopify Plus",
    priceTier: "$1,500 – $4,000+",
    fontDisplay: '"Neue Montreal Light", "Open Sans", Helvetica, Arial, sans-serif',
    fontLabel: "Neue Montreal · Open Sans",
    canvasBg: "#F4F3EE",
    inkColor: "#2A2A2A",
    radiusLabel: "2px / 4px / 35px",
    swatches: ["#FFFFFF", "#F4F3EE", "#E2D8C7", "#A65A3A", "#A1371D", "#786554", "#2A2A2A"],
    storyHref: "?path=/story/albany-park-foundations--design-system-board",
  },
];

const FUNNEL_PILLARS = [
  { key: "01", name: "Homepage", desc: "Header · Announcement · Hero" },
  { key: "02", name: "PLP", desc: "Filters · Sort · Product Card" },
  { key: "03", name: "PDP", desc: "Swatches · BuyBox · Accordion" },
  { key: "04", name: "Cart", desc: "Drawer · Threshold · Stepper" },
  { key: "05", name: "Checkout", desc: "Stepper · Form Validation" },
  { key: "06", name: "Account", desc: "OAuth Sign In · Order Card" },
];

export const ShowcaseHome: React.FC = () => (
  <div
    style={{
      maxWidth: 1080,
      margin: "0 auto",
      padding: "20px 8px 40px",
      color: "#1F1F1F",
      fontFamily:
        '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
    }}
  >
    {/* Hero Banner */}
    <section
      style={{
        background: "#28301C",
        color: "#FAF7EF",
        borderRadius: 16,
        padding: "40px 44px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 24,
        boxShadow: "0 18px 40px rgba(40, 48, 28, 0.14)",
      }}
    >
      <div style={{ maxWidth: 620 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C8D0B0",
            fontWeight: 600,
          }}
        >
          CURATED ECOMMERCE DESIGN SYSTEMS · BY DYLAN (COLOR)
        </div>
        <h1
          style={{
            margin: "12px 0 0",
            fontSize: 36,
            lineHeight: 1.18,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#FAF7EF",
          }}
        >
          DTC Design System Museum
        </h1>
        <p
          style={{
            margin: "14px 0 0",
            fontSize: 15,
            lineHeight: 1.65,
            color: "#DCE2CE",
          }}
        >
          Abstracted from live high-ticket DTC storefronts into clean, visual,
          interactive Storybook galleries — organized strictly by brand.
        </p>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {[
          { num: "02", label: "Brands" },
          { num: "06", label: "Funnel Pages" },
          { num: "06", label: "Primitives" },
        ].map((stat) => (
          <div key={stat.label} style={{ borderLeft: "1px solid rgba(250,247,239,0.2)", paddingLeft: 16 }}>
            <div
              style={{
                fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                fontSize: 26,
                fontWeight: 600,
                color: "#FAF7EF",
                lineHeight: 1,
              }}
            >
              {stat.num}
            </div>
            <div style={{ fontSize: 11.5, color: "#C8D0B0", marginTop: 6 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Showcase Brand Cards */}
    <section style={{ marginTop: 36 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 18,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>
          Featured Brand Systems
        </h2>
        <span style={{ fontSize: 12.5, color: "#666258" }}>
          Select any brand in the sidebar to explore its Foundations, Primitives & Funnel Pages
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: 24,
        }}
      >
        {BRANDS.map((b) => (
          <div
            key={b.name}
            style={{
              background: "#FFFFFF",
              borderRadius: 14,
              border: "1px solid #E5DFD1",
              overflow: "hidden",
              boxShadow: "0 10px 28px rgba(31, 31, 31, 0.05)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Visual Specimen Cover */}
            <div
              style={{
                background: b.canvasBg,
                padding: "28px 28px 22px",
                borderBottom: "1px solid #ECE7DA",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div
                  style={{
                    fontFamily: b.fontDisplay,
                    fontSize: 64,
                    lineHeight: 0.95,
                    fontWeight: 400,
                    color: b.inkColor,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Aa
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: "1px solid #E2DCCE",
                      color: "#363C26",
                    }}
                  >
                    {b.platform}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: "1px solid #E2DCCE",
                      color: "#5D5B53",
                    }}
                  >
                    {b.radiusLabel}
                  </span>
                </div>
              </div>

              {/* Clean Color Strip */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${b.swatches.length}, 1fr)`,
                  height: 36,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              >
                {b.swatches.map((hex) => (
                  <div key={hex} style={{ background: hex }} title={hex} />
                ))}
              </div>
            </div>

            {/* Card Meta */}
            <div style={{ padding: "22px 26px 24px", display: "grid", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{b.name}</h3>
                <span
                  style={{
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 12,
                    color: "#495133",
                    fontWeight: 600,
                  }}
                >
                  {b.priceTier}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#5D5B53" }}>
                {b.tagline}
              </p>
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 12,
                  borderTop: "1px solid #F0ECE0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 12,
                  color: "#6B685E",
                }}
              >
                <span>{b.fontLabel}</span>
                <span style={{ color: "#495133", fontWeight: 600 }}>
                  Foundations · 6 Primitives · 6 Pages →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* 6 Funnel Architecture Strip */}
    <section style={{ marginTop: 36 }}>
      <h2 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 600, color: "#363C26" }}>
        Extraction Scope · 6 Core Ecommerce Funnel Pages
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))",
          gap: 12,
        }}
      >
        {FUNNEL_PILLARS.map((p) => (
          <div
            key={p.key}
            style={{
              background: "#FFFFFF",
              border: "1px solid #E5DFD1",
              borderRadius: 10,
              padding: "14px 16px",
            }}
          >
            <div
              style={{
                fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                fontSize: 11,
                color: "#495133",
                fontWeight: 600,
              }}
            >
              {p.key}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{p.name}</div>
            <div style={{ fontSize: 11.5, color: "#6B685E", marginTop: 4, lineHeight: 1.4 }}>
              {p.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

import React from "react";
import { FunnelCoverageTable, type FunnelCoverageRow } from "./TokenShowcase";

export interface BrandDossierViewProps {
  brandName: string;
  url: string;
  platform: string;
  positioning: string;
  priceTier: string;
  accentBg: string;
  accentInk: string;
  highlights: string[];
  caveats: string[];
  coverage: FunnelCoverageRow[];
}

export const BrandDossierView: React.FC<BrandDossierViewProps> = ({
  brandName,
  url,
  platform,
  positioning,
  priceTier,
  accentBg,
  accentInk,
  highlights,
  caveats,
  coverage,
}) => (
  <div
    style={{
      maxWidth: 1020,
      margin: "0 auto",
      padding: "16px 8px 44px",
      color: "#1F1F1F",
      fontFamily:
        '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
      display: "grid",
      gap: 24,
    }}
  >
    <header
      style={{
        background: accentBg,
        color: accentInk,
        borderRadius: 16,
        padding: "32px 36px",
        border: "1px solid rgba(31,31,31,0.08)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 16,
      }}
    >
      <div style={{ maxWidth: 640 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: 0.72,
            fontWeight: 600,
          }}
        >
          BRAND DESIGN SYSTEM DOSSIER · {platform}
        </div>
        <h1 style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}>
          {brandName}
        </h1>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.6, opacity: 0.88 }}>
          {positioning}
        </p>
      </div>
      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {priceTier}
        </div>
        <div
          style={{
            fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
            fontSize: 12,
            opacity: 0.72,
            marginTop: 4,
          }}
        >
          {url}
        </div>
      </div>
    </header>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 18,
      }}
    >
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5DFD1",
          borderRadius: 14,
          padding: "22px 24px",
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: "#495133", letterSpacing: "0.06em" }}>
          SYSTEM STRENGTHS · 设计系统亮点
        </div>
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8, fontSize: 13.5, lineHeight: 1.6, color: "#333" }}>
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5DFD1",
          borderRadius: 14,
          padding: "22px 24px",
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: "#7A4B2A", letterSpacing: "0.06em" }}>
          AUDIT NOTES · 关键工程与体验发现
        </div>
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8, fontSize: 13.5, lineHeight: 1.6, color: "#333" }}>
          {caveats.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>

    <section
      style={{
        background: "#FFFFFF",
        border: "1px solid #E5DFD1",
        borderRadius: 14,
        padding: "24px 28px 12px",
      }}
    >
      <h2 style={{ margin: "0 0 4px", fontSize: 17, fontWeight: 600 }}>
        6 大电商漏斗页面采集覆盖率
      </h2>
      <p style={{ margin: 0, fontSize: 12.5, color: "#6B685E" }}>
        基于 2026-11-30 本地 Chrome CDP 实测与公开可及路由边界记录。
      </p>
      <FunnelCoverageTable rows={coverage} />
    </section>
  </div>
);

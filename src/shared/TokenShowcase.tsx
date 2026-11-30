import React from "react";

export interface ColorTokenSpec {
  name: string;
  token: string;
  hex: string;
  sourcePages: string;
  usage: string;
  warning?: string;
}

export interface TypeSpec {
  role: string;
  sourcePage: string;
  fontFamily: string;
  size: string;
  weight: string | number;
  lineHeight: string;
  letterSpacing?: string;
  sample: string;
  note?: string;
}

export interface ScaleSpec {
  token: string;
  value: string;
  sourcePage: string;
  usage: string;
}

export interface FunnelCoverageRow {
  page: string;
  route: string;
  status: "verified" | "limited";
  statusLabel: string;
  findings: string;
}

export const FunnelCoverageTable: React.FC<{ rows: FunnelCoverageRow[] }> = ({
  rows,
}) => (
  <div style={{ overflowX: "auto", margin: "16px 0 24px" }}>
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13,
        lineHeight: 1.55,
        background: "#FFFFFF",
        border: "1px solid #E5E5E0",
      }}
    >
      <thead>
        <tr style={{ background: "#F6F5F0", textAlign: "left" }}>
          <th style={{ padding: "10px 12px", borderBottom: "1px solid #E5E5E0", width: 105 }}>
            漏斗页面
          </th>
          <th style={{ padding: "10px 12px", borderBottom: "1px solid #E5E5E0", width: 175 }}>
            路由 / URL
          </th>
          <th style={{ padding: "10px 12px", borderBottom: "1px solid #E5E5E0", width: 145 }}>
            实测状态
          </th>
          <th style={{ padding: "10px 12px", borderBottom: "1px solid #E5E5E0" }}>
            抽出的核心组件与设计系统发现
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.page} style={{ borderBottom: "1px solid #EFEFE9" }}>
            <td style={{ padding: "10px 12px", fontWeight: 600, verticalAlign: "top" }}>
              {r.page}
            </td>
            <td
              style={{
                padding: "10px 12px",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 12,
                color: "#444",
                verticalAlign: "top",
              }}
            >
              {r.route}
            </td>
            <td style={{ padding: "10px 12px", verticalAlign: "top" }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 11.5,
                  fontWeight: 600,
                  background: r.status === "verified" ? "#EAF3E6" : "#FDF3E7",
                  color: r.status === "verified" ? "#26532B" : "#8A4F1D",
                }}
              >
                {r.statusLabel}
              </span>
            </td>
            <td style={{ padding: "10px 12px", color: "#333", verticalAlign: "top" }}>
              {r.findings}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 1;
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const [r, g, b] = rgb.map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export const ColorGrid: React.FC<{ items: ColorTokenSpec[] }> = ({ items }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(235px, 1fr))",
      gap: 16,
    }}
  >
    {items.map((item) => {
      const vsWhite = contrastRatio(item.hex, "#FFFFFF");
      const vsBlack = contrastRatio(item.hex, "#000000");
      const bestLabel =
        vsWhite >= 7
          ? `AAA on #FFF (${vsWhite.toFixed(1)}:1)`
          : vsWhite >= 4.5
            ? `AA on #FFF (${vsWhite.toFixed(1)}:1)`
            : vsBlack >= 7
              ? `AAA on #000 (${vsBlack.toFixed(1)}:1)`
              : `AA/Surface (${vsBlack.toFixed(1)}:1 vs #000)`;

      return (
        <div
          key={item.token}
          className="ds-card"
          style={{
            borderColor: item.warning ? "#C77D55" : undefined,
          }}
        >
          <div
            style={{
              height: 76,
              background: item.hex,
              borderBottom: "1px solid rgba(0,0,0,0.08)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: 8,
            }}
          >
            <span
              style={{
                fontFamily: "var(--ds-font-mono)",
                fontSize: 10,
                background: "rgba(255,255,255,0.92)",
                color: "#1F1F1F",
                padding: "2px 6px",
              }}
            >
              {bestLabel}
            </span>
            <span
              style={{
                fontFamily: "var(--ds-font-mono)",
                fontSize: 11,
                background: "rgba(255,255,255,0.92)",
                color: "#1F1F1F",
                padding: "2px 6px",
              }}
            >
              {item.hex}
            </span>
          </div>
          <div style={{ padding: "12px 14px" }}>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{item.name}</div>
            <div
              style={{
                fontSize: 11,
                fontFamily: "var(--ds-font-mono)",
                color: "var(--ds-text-muted)",
                marginTop: 2,
              }}
            >
              {item.token}
            </div>
            <div style={{ fontSize: 11, color: "var(--ds-text-muted)", marginTop: 4 }}>
              Source: {item.sourcePages}
            </div>
            <div style={{ fontSize: 12, marginTop: 6, lineHeight: 1.45 }}>
              {item.usage}
            </div>
            {item.warning && (
              <div
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  color: "#7A4B2A",
                  background: "#FAF2EC",
                  padding: "6px 8px",
                }}
              >
                {item.warning}
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

export const TypographyTable: React.FC<{ items: TypeSpec[] }> = ({ items }) => (
  <div style={{ display: "grid", gap: 14 }}>
    {items.map((item) => (
      <div key={item.role} className="ds-card" style={{ padding: "14px 16px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "space-between",
            fontSize: 11,
            fontFamily: "var(--ds-font-mono)",
            color: "var(--ds-text-muted)",
            paddingBottom: 8,
            borderBottom: "1px solid var(--ds-border-subtle)",
          }}
        >
          <strong style={{ color: "var(--ds-text-primary)", fontSize: 12 }}>
            {item.role} · [{item.sourcePage}]
          </strong>
          <span>
            {item.fontFamily} · {item.size}/{item.lineHeight} · w{item.weight}
            {item.letterSpacing && item.letterSpacing !== "normal"
              ? ` · ls ${item.letterSpacing}`
              : ""}
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: item.fontFamily,
            fontSize: item.size,
            fontWeight: item.weight,
            lineHeight: item.lineHeight,
            letterSpacing: item.letterSpacing || "normal",
          }}
        >
          {item.sample}
        </div>
        {item.note && (
          <div style={{ marginTop: 8, fontSize: 12, color: "#7A4B2A" }}>{item.note}</div>
        )}
      </div>
    ))}
  </div>
);

export const SpacingScale: React.FC<{ items: ScaleSpec[] }> = ({ items }) => (
  <div style={{ display: "grid", gap: 10 }}>
    {items.map((item) => (
      <div
        key={item.token}
        className="ds-card"
        style={{
          display: "grid",
          gridTemplateColumns: "210px 80px 130px 1fr",
          gap: 12,
          alignItems: "center",
          padding: "10px 14px",
        }}
      >
        <code style={{ fontSize: 12 }}>{item.token}</code>
        <code style={{ fontSize: 12, color: "var(--ds-text-muted)" }}>{item.value}</code>
        <span style={{ fontSize: 11, color: "var(--ds-text-muted)" }}>{item.sourcePage}</span>
        <span style={{ fontSize: 12.5 }}>{item.usage}</span>
      </div>
    ))}
  </div>
);

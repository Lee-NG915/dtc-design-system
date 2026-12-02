import React from "react";

export interface BoardColor {
  name: string;
  hex: string;
}

export interface BoardTypeLevel {
  label: string;
  size: string;
  weight: number;
  lineHeight: string;
  letterSpacing?: string;
  fontFamily: string;
  sample: string;
}

export interface BoardRadius {
  label: string;
  value: string;
}

export interface BoardSpacing {
  label: string;
  px: number;
}

export interface DesignSystemBoardProps {
  brandName: string;
  subtitle: string;
  metaTags: string[];
  accentBg: string;
  accentInk: string;
  specimenFontFamily: string;
  fontFamiliesLabel: string;
  fontWeightsLabel: string;
  colors: BoardColor[];
  typeScale: BoardTypeLevel[];
  radii: BoardRadius[];
  spacings: BoardSpacing[];
}

export const DesignSystemBoard: React.FC<DesignSystemBoardProps> = ({
  brandName,
  subtitle,
  metaTags,
  accentBg,
  accentInk,
  specimenFontFamily,
  fontFamiliesLabel,
  fontWeightsLabel,
  colors,
  typeScale,
  radii,
  spacings,
}) => {
  const maxSpace = Math.max(...spacings.map((s) => s.px), 72);

  return (
    <div
      className="ds-design-board"
      style={{
        width: "100%",
        minWidth: 0,
        maxWidth: 1080,
        margin: "0 auto",
        display: "grid",
        gap: 28,
        fontFamily:
          '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
        color: "#1F1F1F",
      }}
    >
      <style>{`
        .ds-design-board, .ds-design-board * { min-width: 0; }
        @media (max-width: 720px) {
          .ds-design-board { gap: 18px !important; }
          .ds-design-board > header,
          .ds-design-board > section,
          .ds-design-board .ds-board-geometry > section { padding: 20px !important; }
          .ds-design-board .ds-board-colors { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 14px !important; }
          .ds-design-board .ds-board-type-layout { grid-template-columns: minmax(0, 1fr) !important; }
          .ds-design-board .ds-board-geometry { grid-template-columns: minmax(0, 1fr) !important; }
          .ds-design-board .ds-board-radius-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
          .ds-design-board .ds-board-section-heading { flex-wrap: wrap; gap: 8px; }
          .ds-design-board .ds-board-type-row { grid-template-columns: minmax(0, 1fr) !important; gap: 10px; }
        }
      `}</style>
      {/* Header Banner */}
      <header
        style={{
          background: "#FFFFFF",
          border: "1px solid #E6E0D3",
          borderRadius: 16,
          padding: "28px 34px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#6B685E",
              fontWeight: 600,
            }}
          >
            基础设计规范 · FOUNDATIONS
          </div>
          <h1
            style={{
              margin: "6px 0 0",
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {brandName}
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5D5B53" }}>
            {subtitle}
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {metaTags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 12,
                fontWeight: 500,
                padding: "6px 12px",
                borderRadius: 999,
                background: "#FAF7EF",
                border: "1px solid #E5DFD1",
                color: "#363C26",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* 01 · Color Palette */}
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E6E0D3",
          borderRadius: 16,
          padding: "28px 32px 32px",
          boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
        }}
      >
        <div
          className="ds-board-section-heading"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 20,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
            01 · 品牌色彩体系
          </h2>
          <span
            style={{
              fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
              fontSize: 11.5,
              color: "#7A766B",
            }}
          >
            共 {colors.length} 个核心色值
          </span>
        </div>

        <div
          className="ds-board-colors"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 18,
          }}
        >
          {colors.map((c) => (
            <div key={c.name} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  height: 104,
                  borderRadius: 12,
                  background: c.hex,
                  border: "1px solid rgba(31, 31, 31, 0.08)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  padding: "0 2px",
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F1F1F", overflowWrap: "anywhere" }}>
                  {c.name}
                </span>
                <span
                  style={{
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 11.5,
                    color: "#7A766B",
                  }}
                >
                  {c.hex}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 · Typography Specimen */}
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E6E0D3",
          borderRadius: 16,
          padding: "28px 32px 32px",
          boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
        }}
      >
        <div
          className="ds-board-section-heading"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 22,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
            02 · 字体与字阶体系
          </h2>
          <span
            style={{
              fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
              fontSize: 11.5,
              color: "#7A766B",
            }}
          >
            {fontFamiliesLabel}
          </span>
        </div>

        <div
          className="ds-board-type-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(220px, 280px) 1fr",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Large Aa Specimen Card */}
          <div
            style={{
              background: accentBg,
              color: accentInk,
              borderRadius: 14,
              padding: "28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              border: "1px solid rgba(31,31,31,0.06)",
            }}
          >
            <div
              style={{
                fontFamily: specimenFontFamily,
                fontSize: 92,
                lineHeight: 0.95,
                fontWeight: 400,
                letterSpacing: "-0.03em",
              }}
            >
              Aa
            </div>
            <div style={{ marginTop: 28 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{fontFamiliesLabel}</div>
              <div style={{ fontSize: 12, opacity: 0.72, marginTop: 4 }}>
                {fontWeightsLabel}
              </div>
              <div
                style={{
                  fontFamily: specimenFontFamily,
                  fontSize: 12.5,
                  opacity: 0.78,
                  marginTop: 14,
                  letterSpacing: "0.06em",
                  lineHeight: 1.5,
                }}
              >
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                0123456789
              </div>
            </div>
          </div>

          {/* Clean Type Scale Ladder */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {typeScale.map((row, idx) => (
              <div
                key={row.label}
                className="ds-board-type-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: 16,
                  alignItems: "baseline",
                  padding: "14px 0",
                  borderTop: idx === 0 ? "none" : "1px solid #F0ECE0",
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1F1F1F" }}>
                    {row.label}
                  </div>
                  <div
                    style={{
                      fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                      fontSize: 11,
                      color: "#7A766B",
                      marginTop: 2,
                    }}
                  >
                    {row.size} · {row.weight}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: row.fontFamily,
                    fontSize: row.size,
                    fontWeight: row.weight,
                    lineHeight: row.lineHeight,
                    letterSpacing: row.letterSpacing || "normal",
                    color: "#1F1F1F",
                  }}
                >
                  {row.sample}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Geometry (Radius) & Spacing Scale side by side */}
      <div
        className="ds-board-geometry"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: 24,
        }}
      >
        {/* Corner Radius */}
        <section
          style={{
            background: "#FFFFFF",
            border: "1px solid #E6E0D3",
            borderRadius: 16,
            padding: "26px 30px 30px",
            boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
          }}
        >
          <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 600 }}>
            03 · 圆角几何规范
          </h2>
          <div
            className="ds-board-radius-grid"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${radii.length}, 1fr)`,
              gap: 14,
            }}
          >
            {radii.map((r) => (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    maxWidth: 96,
                    background: accentBg,
                    border: "1.5px solid #2A2A2A",
                    borderRadius: r.value,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 12,
                    fontWeight: 600,
                    color: accentInk,
                  }}
                >
                  {r.value}
                </div>
                <span style={{ fontSize: 12, color: "#5D5B53", textAlign: "center" }}>
                  {r.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Spacing Scale */}
        <section
          style={{
            background: "#FFFFFF",
            border: "1px solid #E6E0D3",
            borderRadius: 16,
            padding: "26px 30px 30px",
            boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
          }}
        >
          <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 600 }}>
            04 · 控件高度与间距节奏
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {spacings.map((s) => (
              <div
                key={s.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "68px 46px 1fr",
                  gap: 12,
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 500, color: "#363C26" }}>
                  {s.label}
                </span>
                <span
                  style={{
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 11.5,
                    color: "#7A766B",
                  }}
                >
                  {s.px}px
                </span>
                <div
                  style={{
                    height: 14,
                    background: "#F5F2E9",
                    borderRadius: 999,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${Math.max(6, Math.round((s.px / maxSpace) * 100))}%`,
                      background: accentInk === "#FAF7EF" ? "#28301C" : "#495133",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

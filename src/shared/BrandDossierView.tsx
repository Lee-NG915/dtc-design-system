import React from "react";
import { FunnelCoverageTable, type FunnelCoverageRow } from "./TokenShowcase";

export interface BrandCultureSpec {
  /** 品牌定型标签，例如「慢决策高奢定制」 */
  archetype: string;
  /** 创始人与品牌起点 */
  origin: string;
  /** 核心文化主张 */
  ethos: string;
  /** 目标情绪与用户体感 */
  targetFeeling: string;
}

export interface DesignExpressionItem {
  /** 简单直白的设计原理标题 */
  principle: string;
  /** 网站实测的 Token / 组件做法 */
  mechanism: string;
  /** 带给用户的实际体验与心理感受 */
  userFeeling: string;
}

export interface BrandDossierViewProps {
  brandName: string;
  url: string;
  platform: string;
  positioning: string;
  priceTier: string;
  accentBg: string;
  accentInk: string;
  culture?: BrandCultureSpec;
  expressions?: DesignExpressionItem[];
  highlights: string[];
  caveats: string[];
  coverage: FunnelCoverageRow[];
  capturedAt?: string;
}

export const BrandDossierView: React.FC<BrandDossierViewProps> = ({
  brandName,
  url,
  platform,
  positioning,
  priceTier,
  accentBg,
  accentInk,
  culture,
  expressions,
  highlights,
  caveats,
  coverage,
  capturedAt,
}) => (
  <div
    className="ds-brand-dossier"
    style={{
      width: "100%",
      minWidth: 0,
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
  <style>{`
    .ds-brand-dossier, .ds-brand-dossier * { min-width: 0; }
    @media (max-width: 720px) {
      .ds-brand-dossier > header { padding: 24px !important; }
      .ds-brand-dossier > section { padding: 20px !important; }
      .ds-brand-dossier .ds-dossier-culture,
      .ds-brand-dossier .ds-dossier-expressions,
      .ds-brand-dossier .ds-dossier-highlights { grid-template-columns: minmax(0, 1fr) !important; }
      .ds-brand-dossier .ds-dossier-price { text-align: left !important; }
    }
  `}</style>
    {/* 顶部品牌头图 */}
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
          品牌设计系统档案 · {platform}
        </div>
        <h1 style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}>
          {brandName}
        </h1>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.65, opacity: 0.88 }}>
          {positioning}
        </p>
      </div>
      <div className="ds-dossier-price" style={{ textAlign: "right" }}>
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

    {/* 品牌定型与文化理念 */}
    {culture && (
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5DFD1",
          borderRadius: 16,
          padding: "26px 30px",
          display: "grid",
          gap: 18,
          boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
            品牌定型与文化理念
          </h2>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              padding: "4px 12px",
              borderRadius: 999,
              background: "#FAF7EF",
              border: "1px solid #E5DFD1",
              color: "#363C26",
            }}
          >
            {culture.archetype}
          </span>
        </div>

        <div
          className="ds-dossier-culture"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          <div
            style={{
              background: "#FAF7EF",
              borderRadius: 12,
              padding: "16px 18px",
              border: "1px solid #ECE7DA",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: "#495133" }}>
              品牌起点与基因
            </div>
            <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.65, color: "#333" }}>
              {culture.origin}
            </p>
          </div>

          <div
            style={{
              background: "#FAF7EF",
              borderRadius: 12,
              padding: "16px 18px",
              border: "1px solid #ECE7DA",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: "#495133" }}>
              核心文化主张
            </div>
            <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.65, color: "#333" }}>
              {culture.ethos}
            </p>
          </div>

          <div
            style={{
              background: "#FAF7EF",
              borderRadius: 12,
              padding: "16px 18px",
              border: "1px solid #ECE7DA",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: "#495133" }}>
              想传递给用户的感受
            </div>
            <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.65, color: "#333" }}>
              {culture.targetFeeling}
            </p>
          </div>
        </div>
      </section>
    )}

    {/* 设计系统如何把文化理念传递给用户 */}
    {expressions && expressions.length > 0 && (
      <section
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5DFD1",
          borderRadius: 16,
          padding: "26px 30px",
          display: "grid",
          gap: 18,
          boxShadow: "0 8px 24px rgba(31, 31, 31, 0.04)",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
            设计系统如何把理念传递给用户
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: 12.5, color: "#6B685E" }}>
            从「设计原理 → 网站实测表达 → 用户实际体感」拆解这套视觉语言为什么有效或失真。
          </p>
        </div>

        <div
          className="ds-dossier-expressions"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
            gap: 16,
          }}
        >
          {expressions.map((item, idx) => (
            <div
              key={item.principle}
              style={{
                border: "1px solid #ECE7DA",
                borderRadius: 12,
                padding: "18px 20px",
                background: "#FFFEFB",
                display: "grid",
                gap: 10,
                alignContent: "start",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#495133",
                    background: "#F0F2E8",
                    padding: "2px 8px",
                    borderRadius: 999,
                  }}
                >
                  0{idx + 1}
                </span>
                <strong style={{ fontSize: 14.5, color: "#1F1F1F" }}>
                  {item.principle}
                </strong>
              </div>

              <div style={{ fontSize: 13, lineHeight: 1.6, color: "#5D5B53" }}>
                <span style={{ fontWeight: 600, color: "#363C26" }}>实测表达：</span>
                {item.mechanism}
              </div>

              <div
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: "#222",
                  background: "#FAF7EF",
                  borderLeft: "3px solid #495133",
                  padding: "10px 12px",
                  borderRadius: "0 8px 8px 0",
                }}
              >
                <span style={{ fontWeight: 600, color: "#28301C" }}>用户体感：</span>
                {item.userFeeling}
              </div>
            </div>
          ))}
        </div>
      </section>
    )}

    {/* 亮点与工程发现 */}
    <div
      className="ds-dossier-highlights"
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
          设计系统亮点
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
          关键工程与体验发现
        </div>
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8, fontSize: 13.5, lineHeight: 1.6, color: "#333" }}>
          {caveats.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>

    {/* 6 大漏斗覆盖率矩阵 */}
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
        基于 {capturedAt ? `${capturedAt} ` : ""}本地 Chrome CDP 实测与公开可及路由边界记录。
      </p>
      <FunnelCoverageTable rows={coverage} />
    </section>
  </div>
);

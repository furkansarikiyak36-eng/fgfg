import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const BrandPortfolioPage = ({ selectedBrand, setSelectedBrand, effectiveBrands = BRANDS }) => {
  const brand = effectiveBrands.find(b => b.id === selectedBrand) || effectiveBrands[0];
  const radarAxes = ["Financial Momentum","Profitability","Market Leadership","Consumer Loyalty","Digital Engagement","Innovation","Sustainability","Premium Potential","Geo Diversity","Competitive Moat","Z-Gen Resonance","Strategic Weight"];

  return (
    <div>
      <SectionTitle sub="Select a brand to explore its full 40-field strategic profile">Brand Portfolio</SectionTitle>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {BRANDS.map(b => (
          <button key={b.id} onClick={() => setSelectedBrand(b.id)}
            style={{ background: selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.05)", border: `1px solid ${selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.1)"}`, color: selectedBrand === b.id ? "#fff" : "#9CA3AF", borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer", fontWeight: selectedBrand === b.id ? 700 : 400 }}>
            {b.name}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#F9FAFB" }}>{brand.name}</h3>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <Badge text={brand.category} color={SEGMENTS[brand.category]} />
                <Badge text={brand.status} color={brand.status === "Strong" ? "#34D399" : "#FBBF24"} />
                <Badge text={brand.bcg} color={BCG_COLORS[brand.bcg]} />
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#34D399", fontFamily: "'IBM Plex Mono', monospace" }}>€{brand.revenue}B</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>FY Revenue</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[["USG %", brand.usg + "%", "#FBBF24"], ["NPS", brand.nps, "#818CF8"], ["Margin", brand.margin + "%", "#34D399"], ["CLV", "€" + brand.clv, "#3B82F6"], ["Mkt Share", brand.marketShare + "%", "#06B6D4"], ["Elasticity", brand.elasticity, "#F472B6"]].map(([k, v, c]) => (
              <div key={k} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: c, fontFamily: "'IBM Plex Mono', monospace" }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#9CA3AF", lineHeight: 1.6, marginBottom: 12 }}>
            <span style={{ color: "#60A5FA", fontWeight: 600 }}>Insight: </span>{brand.insight}
          </div>
          <div style={{ fontSize: 12, color: "#9CA3AF", lineHeight: 1.6, marginBottom: 12 }}>
            <span style={{ color: "#F87171", fontWeight: 600 }}>Risk: </span>{brand.risk}
          </div>
          <div style={{ fontSize: 12, color: "#9CA3AF", lineHeight: 1.6 }}>
            <span style={{ color: "#34D399", fontWeight: 600 }}>Action: </span>{brand.action}
          </div>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 10 }}>12-AXIS BRAND HEALTH RADAR</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarAxes.map((a, i) => ({ subject: a.split(" ")[0], value: brand.radarScores[i] }))}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#6B7280", fontSize: 9 }} />
              <Radar dataKey="value" stroke={SEGMENTS[brand.category]} fill={SEGMENTS[brand.category]} fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 14 }}>CONSUMER FUNNEL (AIDA)</div>
          {[["Awareness", brand.awareness, "#3B82F6"], ["Consideration", brand.consideration, "#06B6D4"], ["Preference", brand.preference, "#8B5CF6"], ["Purchase", brand.purchase, "#FBBF24"], ["Loyalty", brand.loyalty, "#34D399"]].map(([stage, val, color]) => (
            <div key={stage} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>{stage}</span>
                <span style={{ fontSize: 12, color, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{val}%</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 6 }}>
                <div style={{ width: `${val}%`, background: color, height: "100%", borderRadius: 4, transition: "width 0.6s ease" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 12 }}>TOP 5 MARKETS</div>
          {brand.markets.map(([country, share, flag]) => (
            <div key={country} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 16 }}>{flag}</span>
              <span style={{ fontSize: 13, color: "#D1D5DB", width: 100 }}>{country}</span>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 6 }}>
                <div style={{ width: `${share}%`, background: SEGMENTS[brand.category], height: "100%", borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 12, color: "#9CA3AF", minWidth: 30, textAlign: "right" }}>{share}%</span>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: "10px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 8 }}>
            <div style={{ fontSize: 11, color: "#6B7280" }}>5-YEAR VISION</div>
            <div style={{ fontSize: 12, color: "#D1D5DB", marginTop: 4 }}>{brand.vision5y}</div>
          </div>
          {brand.strategicRec && (
            <div style={{ marginTop: 10, padding: "12px 14px", background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: "#A78BFA", fontWeight: 700, marginBottom: 6 }}>🧠 STRATEGIC RECOMMENDATION</div>
              <div style={{ fontSize: 12, color: "#D1D5DB", lineHeight: 1.6 }}>{brand.strategicRec}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


export { BrandPortfolioPage };

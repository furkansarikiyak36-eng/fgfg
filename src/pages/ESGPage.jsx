import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const ESGPage = () => (
  <div>
    <SectionTitle sub="Progress against Unilever's 2030 Sustainability Commitments">ESG Dashboard</SectionTitle>
    <div style={{ display: "flex", gap: 14, marginBottom: 24 }}>
      {[["Net Zero Target", "2039", "#34D399"], ["Plastics Reduced", "32%", "#3B82F6"], ["Renewable Energy", "74%", "#FBBF24"], ["Sustainable Sourcing", "68%", "#8B5CF6"]].map(([k, v, c]) => (
        <StatCard key={k} label={k} value={v} color={c} />
      ))}
    </div>
    {Object.entries(ESG_DATA).map(([category, metrics]) => (
      <div key={category} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20, marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>{category}</div>
        {metrics.map(m => {
          const pct = m.direction === "higher" ? Math.min((m.current / m.target) * 100, 100) : Math.max(100 - (m.current / m.base) * 100, 0);
          return (
            <div key={m.kpi} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: "#D1D5DB" }}>{m.kpi}</span>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>Target: {m.target}{m.unit}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#34D399", fontFamily: "'IBM Plex Mono', monospace" }}>{m.current.toLocaleString()}{m.unit}</span>
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 6, height: 8 }}>
                <div style={{ width: `${pct}%`, background: "linear-gradient(90deg, #34D399, #3B82F6)", height: "100%", borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 10, color: "#6B7280", marginTop: 3 }}>{pct.toFixed(0)}% toward target</div>
            </div>
          );
        })}
      </div>
    ))}
  </div>
);


export { ESGPage };

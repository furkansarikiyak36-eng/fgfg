import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const CountryPage = () => {
  const [selected, setSelected] = useState(0);
  const country = COUNTRIES[selected];
  return (
    <div>
      <SectionTitle sub="Deep-dive market intelligence for 10 priority geographies">Country Analytics</SectionTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {COUNTRIES.map((c, i) => (
          <button key={c.name} onClick={() => setSelected(i)}
            style={{ background: selected === i ? "#3B82F6" : "rgba(255,255,255,0.05)", border: `1px solid ${selected === i ? "#3B82F6" : "rgba(255,255,255,0.1)"}`, color: selected === i ? "#fff" : "#9CA3AF", borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            {c.flag} {c.name}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
          <div style={{ fontSize: 20, marginBottom: 4 }}>{country.flag} <span style={{ fontWeight: 700, fontSize: 18, color: "#F9FAFB" }}>{country.name}</span></div>
          <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 20 }}>GDP: ${country.gdp}T</div>
          {[["Market Penetration", country.penetration, "#3B82F6"], ["Premium Readiness", country.premium, "#8B5CF6"], ["Digital Commerce", country.digital, "#06B6D4"], ["Sustainability Index", country.sustainability, "#10B981"], ["Brand Loyalty", country.loyalty, "#FBBF24"], ["Growth Potential", country.growth, "#F472B6"]].map(([k, v, c]) => (
            <div key={k} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>{k}</span>
                <span style={{ fontSize: 12, color: c, fontWeight: 700 }}>{v}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 6 }}>
                <div style={{ width: `${v}%`, background: c, height: "100%", borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
          {[["🎯 Strategic Opportunity", country.opportunity, "#34D399"], ["⚠️ Key Threat", country.threat, "#F87171"], ["🏮 Cultural Code", country.culture, "#FBBF24"], ["🧠 Consumer Psychology", country.psychology, "#818CF8"]].map(([label, value, color]) => (
            <div key={label} style={{ marginBottom: 18, paddingBottom: 18, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color, marginBottom: 6 }}>{label}</div>
              <div style={{ fontSize: 13, color: "#D1D5DB", lineHeight: 1.6 }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export { CountryPage };

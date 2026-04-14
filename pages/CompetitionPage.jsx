import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const CompetitionPage = () => (
  <div>
    <SectionTitle sub="6-axis competitive benchmarking vs. P&G, Nestlé, and Henkel">Competitive Analysis</SectionTitle>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>6-AXIS RADAR COMPARISON</div>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={COMPETITOR_RADAR}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: "#9CA3AF", fontSize: 10 }} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#9CA3AF" }} />
            <Radar name="Unilever" dataKey="Unilever" stroke="#34D399" fill="#34D399" fillOpacity={0.18} />
            <Radar name="P&G" dataKey="PG" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
            <Radar name="Nestlé" dataKey="Nestle" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.1} />
            <Radar name="Henkel" dataKey="Henkel" stroke="#818CF8" fill="#818CF8" fillOpacity={0.08} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>COMPETITIVE INTELLIGENCE</div>
        {[["🌱 Sustainability Lead vs All Peers", "Unilever scores 91 on Sustainability — highest of all tracked FMCG companies. Regulatory premium growing as EU Green Claims Directive tightens.", "#34D399"],
          ["🧠 Purpose Moat", "Dove Real Beauty, Knorr Regenerative Agriculture — brand purpose drives pricing power. P&G functional positioning is harder to differentiate at this level.", "#3B82F6"],
          ["🌍 Emerging Market Alpha", "Unilever has 2× the penetration of P&G in India, Indonesia, Nigeria. Surf Excel, Lifebuoy, Pond's are structural moats in high-growth geographies.", "#FBBF24"],
          ["⚔️ Nestlé Food Threat", "Nestlé's Maggi, Nescafé and KitKat ecosystem creates direct category pressure on Knorr and Hellmann's in key growth markets. Premium food innovation is a contested battleground.", "#F87171"],
          ["⚡ Digital Commerce Gap", "Henkel and P&G are outpacing Unilever in D2C and retail media ROI. Platform investment acceleration is Q1 2025 board priority.", "#F472B6"],
        ].map(([t, d, c]) => (
          <div key={t} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: c, marginBottom: 4 }}>{t}</div>
            <div style={{ fontSize: 11, color: "#9CA3AF", lineHeight: 1.5 }}>{d}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);


export { CompetitionPage };

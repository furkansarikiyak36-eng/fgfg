import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const FinancialsPage = ({ effectiveBrands = BRANDS, simEnabled = false }) => {
  const totalRevSim = effectiveBrands.reduce((s, b) => s + b.revenue, 0);
  const avgMarginSim = (effectiveBrands.reduce((s, b) => s + b.margin, 0) / effectiveBrands.length).toFixed(1);
  const revDelta = ((totalRevSim - 60.76) / 60.76 * 100).toFixed(1);
  return (
  <div>
    <SectionTitle sub="Consolidated financial statements & segment performance">Financials {simEnabled && <span style={{ fontSize: 12, color: "#A78BFA", fontWeight: 400 }}>⚡ Simulated</span>}</SectionTitle>
    {simEnabled && (
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 16 }}>
        <div style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 10, padding: "12px 20px", flex: 1 }}>
          <div style={{ fontSize: 11, color: "#A78BFA", marginBottom: 4 }}>SIMULATED PORTFOLIO REVENUE</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#F9FAFB", fontFamily: "'IBM Plex Mono', monospace" }}>€{totalRevSim.toFixed(2)}B</div>
          <div style={{ fontSize: 11, color: Number(revDelta) >= 0 ? "#34D399" : "#F87171", marginTop: 2 }}>{Number(revDelta) >= 0 ? "▲" : "▼"} {Math.abs(Number(revDelta))}% vs actual</div>
        </div>
        <div style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 10, padding: "12px 20px", flex: 1 }}>
          <div style={{ fontSize: 11, color: "#A78BFA", marginBottom: 4 }}>SIMULATED AVG MARGIN</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#F9FAFB", fontFamily: "'IBM Plex Mono', monospace" }}>{avgMarginSim}%</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>Portfolio weighted average</div>
        </div>
      </div>
    )}
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 24 }}>
      {FINANCIALS.margins.map(m => <StatCard key={m.metric} label={m.metric} value={`${m.value}%`} color={m.value > 30 ? "#34D399" : "#FBBF24"} />)}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>TOTAL REVENUE TREND (€B)</div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={FINANCIALS.revenue}>
            <XAxis dataKey="year" tick={{ fill: "#6B7280", fontSize: 11 }} />
            <YAxis tick={{ fill: "#6B7280", fontSize: 11 }} domain={[48, 65]} />
            <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} />
            <Line type="monotone" dataKey="total" stroke="#34D399" strokeWidth={3} dot={{ fill: "#34D399", r: 5 }} name="Total (€B)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>COMPETITOR BENCHMARK (€B)</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={FINANCIALS.competitors} layout="vertical">
            <XAxis type="number" tick={{ fill: "#6B7280", fontSize: 10 }} />
            <YAxis dataKey="name" type="category" tick={{ fill: "#D1D5DB", fontSize: 12 }} width={60} />
            <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} />
            <Bar dataKey="revenue" fill="#3B82F6" radius={[0,4,4,0]} name="Revenue €B" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
  );
};


export { FinancialsPage };

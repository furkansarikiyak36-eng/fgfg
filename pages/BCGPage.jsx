import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const BCGPage = ({ effectiveBrands = BRANDS, simEnabled = false }) => {
  const scatter = effectiveBrands.map(b => ({ x: b.marketShare, y: b.categoryGrowth, name: b.name, bcg: b.bcg, size: b.revenue * 10 }));
  return (
    <div>
      <SectionTitle sub="Portfolio mapping by relative market share vs. category growth rate">BCG Growth Matrix {simEnabled && <span style={{ fontSize: 12, color: "#A78BFA", fontWeight: 400 }}>⚡ Simulated</span>}</SectionTitle>
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {Object.entries(BCG_COLORS).map(([label, color]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>{label}: {BRANDS.filter(b => b.bcg === label).length}</span>
          </div>
        ))}
      </div>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
        <div style={{ position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginBottom: 8 }}>
            {[["⭐ STARS", "#FBBF24"], ["❓ QUESTION MARKS", "#818CF8"], ["🐄 CASH COWS", "#34D399"], ["🐕 DOGS", "#F87171"]].map(([l, c]) => (
              <div key={l} style={{ background: "rgba(255,255,255,0.02)", border: `1px dashed ${c}33`, borderRadius: 8, padding: "6px 12px", fontSize: 11, color: c, fontWeight: 600, textAlign: "center" }}>{l}</div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
              <XAxis dataKey="x" name="Market Share %" type="number" tick={{ fill: "#6B7280", fontSize: 10 }} label={{ value: "Relative Market Share %", position: "bottom", fill: "#6B7280", fontSize: 11 }} />
              <YAxis dataKey="y" name="Category Growth %" type="number" tick={{ fill: "#6B7280", fontSize: 10 }} label={{ value: "Category Growth %", angle: -90, position: "insideLeft", fill: "#6B7280", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} formatter={(v, n) => [v, n]} cursor={{ strokeDasharray: "3 3", stroke: "#374151" }} />
              {Object.entries(BCG_COLORS).map(([label, color]) => (
                <Scatter key={label} name={label} data={scatter.filter(d => d.bcg === label)} fill={color} fillOpacity={0.85} />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};


export { BCGPage };

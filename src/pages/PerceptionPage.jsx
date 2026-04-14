import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const PerceptionPage = () => {
  return (
    <div>
      <SectionTitle sub="2D brand positioning map — consumer perception vs. competitive landscape">Perception Map</SectionTitle>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
        <div style={{ position: "relative", height: 420, background: "rgba(255,255,255,0.01)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#4B5563" }}>High Quality / Premium</div>
          <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#4B5563" }}>Accessible / Value</div>
          <div style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#4B5563" }}>Traditional</div>
          <div style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#4B5563" }}>Modern / Innovative</div>
          {[
            { name: "Dove", x: 62, y: 32, cat: "Personal Care" },
            { name: "Axe/Lynx", x: 72, y: 56, cat: "Personal Care" },
            { name: "Dermalogica", x: 80, y: 20, cat: "Beauty & Wellbeing" },
            { name: "Nutrafol", x: 78, y: 22, cat: "Beauty & Wellbeing" },
            { name: "Liquid I.V.", x: 76, y: 58, cat: "Beauty & Wellbeing" },
            { name: "Lux", x: 70, y: 38, cat: "Beauty & Wellbeing" },
            { name: "Vaseline", x: 54, y: 35, cat: "Beauty & Wellbeing" },
            { name: "Pond's", x: 56, y: 45, cat: "Beauty & Wellbeing" },
            { name: "Pukka", x: 74, y: 28, cat: "Foods" },
            { name: "Magnum", x: 66, y: 30, cat: "Foods" },
            { name: "Maille", x: 78, y: 28, cat: "Foods" },
            { name: "Hellmann's", x: 58, y: 38, cat: "Foods" },
            { name: "Knorr", x: 42, y: 48, cat: "Foods" },
            { name: "Lipton", x: 36, y: 52, cat: "Foods" },
            { name: "Omo/Persil", x: 44, y: 44, cat: "Home Care" },
            { name: "Cif", x: 60, y: 50, cat: "Home Care" },
            { name: "Surf Excel", x: 48, y: 60, cat: "Home Care" },
            { name: "Rexona", x: 62, y: 50, cat: "Personal Care" },
            { name: "Lifebuoy", x: 32, y: 58, cat: "Personal Care" },
            { name: "P&G", x: 72, y: 24, isCompetitor: true },
            { name: "L'Oréal", x: 84, y: 18, isCompetitor: true },
            { name: "Colgate", x: 54, y: 42, isCompetitor: true },
          ].map(b => {
            const color = b.isCompetitor ? "#6B7280" : SEGMENTS[b.cat];
            return (
              <div key={b.name} style={{ position: "absolute", left: `${b.x}%`, top: `${b.y}%`, transform: "translate(-50%, -50%)", textAlign: "center", zIndex: 1 }}>
                <div style={{ width: 9, height: 9, borderRadius: "50%", background: b.isCompetitor ? "transparent" : color, margin: "0 auto 3px", border: b.isCompetitor ? `2px dashed #6B7280` : `2px solid ${color}88` }} />
                <div style={{ fontSize: 9, color: b.isCompetitor ? "#4B5563" : color, fontWeight: 600, whiteSpace: "nowrap", textShadow: "0 1px 3px #0D1117" }}>{b.name}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
          {Object.entries(SEGMENTS).map(([seg, color]) => (
            <div key={seg} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{seg}</span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", border: "2px dashed #6B7280" }} />
            <span style={{ fontSize: 11, color: "#6B7280" }}>Competitors</span>
          </div>
        </div>
      </div>
    </div>
  );
};


export { PerceptionPage };

import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const PersonaPage = () => {
  const personaData = [
    ["18-35","Self-expression","Authenticity","Ingredient skepticism"],
    ["28-50","Cleanliness","Family care","Private label"],
    ["22-38","Glamour","Aspiration","Aging perception"],
    ["20-40","Hair health","Confidence","Premium gap"],
    ["30-55","Cooking joy","Family bond","Clean label trend"],
    ["25-45","Taste pleasure","Nostalgia","Health shift"],
    ["35-60","Wellness ritual","Comfort","Energy drink shift"],
    ["18-40","Active performance","Confidence","Natural trend"],
    ["22-38","Style authority","Salon quality","Mid-tier squeeze"],
    ["16-30","Identity & cool","Belonging","Old perception"],
    ["25-55","Skin healing","Trust & care","Petroleum backlash"],
    ["20-45","Skin brightening","Beauty ideal","K-beauty disruption"],
    ["18-40","Sensitivity care","Gentleness","Indie clean brands"],
    ["30-55","Hair science","Evidence-based","Regulatory risk"],
    ["18-40","Family hygiene","Safety","Commoditization"],
    ["16-28","Fresh & confident","Romance","Whitening competition"],
    ["25-55","Family oral care","Dentist trust","Electric brushes"],
    ["28-50","Powerful clean","Home pride","Eco-format shift"],
    ["25-50","Germ-free home","Family protection","Green trend"],
    ["28-55","Softness & scent","Care & nurture","Format complexity"],
    ["22-50","Tough on stains","Family love","E-commerce private label"],
    ["18-45","Indulgence","Pleasure","Health trend"],
    ["22-45","Values & ethics","Activism","Corporate tension"],
    ["30-60","Gourmet taste","Heritage","Geographic limits"],
    ["28-55","Wellness ritual","Holistic health","Category crowding"],
    ["35-65","Traditional comfort","Heritage","Youth relevance"],
    ["25-45","Nutrition & energy","Health growth","Malt perception"],
    ["18-40","Performance sport","Active identity","Natural competition"],
    ["30-55","Clinical results","Expert trust","Exclusivity risk"],
    ["20-40","Hydration & energy","Active lifestyle","Startup competition"],
  ];

  return (
    <div>
      <SectionTitle sub="Buyer persona atlas — demographics, psychographics and emotional connection across 30 brands">Persona Atlas</SectionTitle>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {["Brand", "Segment", "Age Range", "NPS", "Primary Driver", "Emotional Bond", "Key Risk", "CLV €"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6B7280", fontWeight: 600, borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BRANDS.map((b, i) => {
              const p = personaData[i] || ["25-45","Quality","Trust","Competition"];
              return (
                <tr key={b.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 700, color: "#F9FAFB" }}>{b.name}</td>
                  <td style={{ padding: "12px 14px" }}><Badge text={b.category} color={SEGMENTS[b.category]} /></td>
                  <td style={{ padding: "12px 14px", color: "#9CA3AF", fontFamily: "'IBM Plex Mono', monospace" }}>{p[0]}</td>
                  <td style={{ padding: "12px 14px", color: b.nps > 70 ? "#34D399" : b.nps > 55 ? "#FBBF24" : "#F87171", fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{b.nps}</td>
                  <td style={{ padding: "12px 14px", color: "#D1D5DB" }}>{p[1]}</td>
                  <td style={{ padding: "12px 14px", color: "#9CA3AF" }}>{p[2]}</td>
                  <td style={{ padding: "12px 14px", color: "#F87171", fontSize: 11 }}>{p[3]}</td>
                  <td style={{ padding: "12px 14px", color: "#FBBF24", fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{b.clv}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export { PersonaPage };

import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const SimulationStudio = ({ selectedBrand, setSelectedBrand, simState, setSimState, simEnabled, setSimEnabled }) => {
  const baseBrand = BRANDS.find(b => b.id === selectedBrand) || BRANDS[0];

  const [controls, setControls] = useState({ price: 0, marketing: 0, innovation: 5, distribution: 0, cogs: 0 });

  const compute = (b, c) => {
    const volumeMultiplier = 1 + (c.price * b.elasticity / 100);
    const newRevenue = b.revenue * (1 + c.price / 100) * volumeMultiplier;
    const newMargin = Math.max(0, b.margin - c.cogs * 0.6);
    const newAwareness = Math.min(100, Math.round(b.awareness * (1 + c.marketing * 0.12 / 100)));
    const newConsideration = Math.min(100, Math.round(b.consideration * (1 + c.marketing * 0.15 / 100)));
    const newPreference = Math.min(100, Math.round(b.preference + (c.innovation - 5) * 2));
    const newPurchase = Math.min(100, Math.round(b.purchase * (1 + c.distribution * 0.4 / 100)));
    const newLoyalty = Math.min(100, Math.round(b.loyalty + (c.innovation - 5) * 1.5));
    const newProfit = newRevenue * newMargin / 100;
    const baseProfit = b.revenue * b.margin / 100;
    return { newRevenue, newMargin, newAwareness, newConsideration, newPreference, newPurchase, newLoyalty, newProfit, baseProfit };
  };

  const result = compute(baseBrand, controls);

  const resetSim = () => {
    setControls({ price: 0, marketing: 0, innovation: 5, distribution: 0, cogs: 0 });
    setSimEnabled(false);
    setSimState(null);
  };

  const applyGlobally = () => {
    const updated = { ...baseBrand, revenue: Number(result.newRevenue.toFixed(2)), margin: Number(result.newMargin.toFixed(1)), awareness: result.newAwareness, consideration: result.newConsideration, preference: result.newPreference, purchase: result.newPurchase, loyalty: result.newLoyalty };
    setSimState({ brandId: baseBrand.id, data: updated });
    setSimEnabled(true);
  };

  const revDelta = ((result.newRevenue - baseBrand.revenue) / baseBrand.revenue * 100).toFixed(1);
  const profDelta = ((result.newProfit - result.baseProfit) / result.baseProfit * 100).toFixed(1);
  const mgnDelta = (result.newMargin - baseBrand.margin).toFixed(1);

  const sliders = [
    { key: "price", label: "Price Change", min: -20, max: 20, unit: "%", color: "#FBBF24", desc: "Affects volume via elasticity" },
    { key: "marketing", label: "Marketing Investment Δ", min: -30, max: 50, unit: "%", color: "#3B82F6", desc: "Drives Awareness & Consideration" },
    { key: "innovation", label: "Innovation Score", min: 1, max: 10, unit: "/10", color: "#8B5CF6", desc: "Lifts Preference & Loyalty" },
    { key: "distribution", label: "Distribution Width Δ", min: -10, max: 30, unit: "%", color: "#34D399", desc: "Boosts Purchase rate" },
    { key: "cogs", label: "COGS Change", min: -10, max: 30, unit: "%", color: "#F87171", desc: "Compresses gross margin" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <SectionTitle sub="Multi-lever P&L simulator — changes propagate globally to Overview, BCG, and Financials">Brand Simulation Studio</SectionTitle>
        <div style={{ display: "flex", gap: 8 }}>
          {simEnabled && (
            <div style={{ padding: "6px 14px", background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.4)", borderRadius: 8, fontSize: 11, color: "#FBBF24", display: "flex", alignItems: "center", gap: 6 }}>
              <span>⚡</span> Simulation active — other pages show simulated data
            </div>
          )}
          <button onClick={resetSim} style={{ padding: "6px 14px", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)", borderRadius: 8, fontSize: 11, color: "#F87171", cursor: "pointer" }}>
            Reset
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {BRANDS.map(b => (
          <button key={b.id} onClick={() => { setSelectedBrand(b.id); setControls({ price: 0, marketing: 0, innovation: 5, distribution: 0, cogs: 0 }); setSimEnabled(false); setSimState(null); }}
            style={{ background: selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.05)", border: `1px solid ${selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.1)"}`, color: selectedBrand === b.id ? "#fff" : "#9CA3AF", borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer" }}>
            {b.name}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* LEFT: CONTROL PANEL */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#F9FAFB", marginBottom: 4 }}>{baseBrand.name} — Control Panel</div>
          <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 20 }}>Elasticity: <span style={{ color: "#FBBF24", fontFamily: "'IBM Plex Mono', monospace" }}>{baseBrand.elasticity}</span> · Base Revenue: <span style={{ color: "#34D399", fontFamily: "'IBM Plex Mono', monospace" }}>€{baseBrand.revenue}B</span></div>
          {sliders.map(s => (
            <div key={s.key} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div>
                  <span style={{ fontSize: 12, color: "#D1D5DB", fontWeight: 600 }}>{s.label}</span>
                  <span style={{ fontSize: 10, color: "#4B5563", marginLeft: 8 }}>{s.desc}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 800, color: s.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                  {controls[s.key] > 0 && s.key !== "innovation" ? "+" : ""}{controls[s.key]}{s.unit}
                </span>
              </div>
              <input type="range" min={s.min} max={s.max} value={controls[s.key]}
                onChange={e => setControls(prev => ({ ...prev, [s.key]: Number(e.target.value) }))}
                style={{ width: "100%", accentColor: s.color, cursor: "pointer" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#374151", marginTop: 2 }}>
                <span>{s.min}{s.unit}</span><span>0</span><span>{s.max}{s.unit}</span>
              </div>
            </div>
          ))}
          <button onClick={applyGlobally}
            style={{ width: "100%", padding: "12px", background: "linear-gradient(90deg, #1D4ED8, #7C3AED)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
            ⚡ Apply Simulation Globally
          </button>
        </div>

        {/* RIGHT: IMPACT DASHBOARD */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>P&L IMPACT SUMMARY</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                ["Revenue Δ", (revDelta > 0 ? "+" : "") + revDelta + "%", Number(revDelta) >= 0 ? "#34D399" : "#F87171"],
                ["Profit Δ", (profDelta > 0 ? "+" : "") + profDelta + "%", Number(profDelta) >= 0 ? "#34D399" : "#F87171"],
                ["Margin Δ", (mgnDelta > 0 ? "+" : "") + mgnDelta + "pp", Number(mgnDelta) >= 0 ? "#34D399" : "#F87171"],
                ["New Revenue", `€${result.newRevenue.toFixed(2)}B`, "#FBBF24"],
                ["New Profit", `€${result.newProfit.toFixed(2)}B`, "#FBBF24"],
                ["New Margin", `${result.newMargin.toFixed(1)}%`, "#FBBF24"],
              ].map(([k, v, c]) => (
                <div key={k} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 3 }}>{k}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: c, fontFamily: "'IBM Plex Mono', monospace" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>FUNNEL IMPACT</div>
            {[
              ["Awareness", baseBrand.awareness, result.newAwareness, "#3B82F6"],
              ["Consideration", baseBrand.consideration, result.newConsideration, "#06B6D4"],
              ["Preference", baseBrand.preference, result.newPreference, "#8B5CF6"],
              ["Purchase", baseBrand.purchase, result.newPurchase, "#FBBF24"],
              ["Loyalty", baseBrand.loyalty, result.newLoyalty, "#34D399"],
            ].map(([stage, base, sim, color]) => {
              const delta = sim - base;
              return (
                <div key={stage} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 11, color: "#9CA3AF" }}>{stage}</span>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{base}%</span>
                      <span style={{ fontSize: 10, color: delta > 0 ? "#34D399" : delta < 0 ? "#F87171" : "#6B7280" }}>{delta > 0 ? "▲" : delta < 0 ? "▼" : "="}{Math.abs(delta)}pp</span>
                      <span style={{ fontSize: 12, color, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{sim}%</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 2 }}>
                    <div style={{ flex: base, background: color + "44", height: 5, borderRadius: 3 }} />
                    <div style={{ flex: Math.max(0, sim - base), background: color, height: 5, borderRadius: 3 }} />
                    <div style={{ flex: 100 - sim, background: "rgba(255,255,255,0.04)", height: 5, borderRadius: 3 }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 10 }}>REVENUE SENSITIVITY CURVE</div>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={[-20,-15,-10,-5,0,5,10,15,20].map(p => {
                const ve = p * baseBrand.elasticity;
                const nr = baseBrand.revenue * (1 + p/100) * (1 + ve/100);
                return { price: p + "%", revenue: Number(nr.toFixed(2)) };
              })}>
                <XAxis dataKey="price" tick={{ fill: "#6B7280", fontSize: 9 }} />
                <YAxis tick={{ fill: "#6B7280", fontSize: 9 }} />
                <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 6, fontSize: 11, color: "#F9FAFB" }} formatter={v => ["€" + v + "B"]} />
                <Line type="monotone" dataKey="revenue" stroke={SEGMENTS[baseBrand.category]} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};


export { SimulationStudio };

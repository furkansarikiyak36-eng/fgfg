import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const FunnelPage = ({ selectedBrand, setSelectedBrand }) => {
  const [tab, setTab] = useState("classic");
  const brand = BRANDS.find(b => b.id === selectedBrand) || BRANDS[0];
  const fd = brand.funnelDeep;
  const stages = [
    { name: "Awareness", value: brand.awareness },
    { name: "Consideration", value: brand.consideration },
    { name: "Preference", value: brand.preference },
    { name: "Purchase", value: brand.purchase },
    { name: "Loyalty", value: brand.loyalty },
  ];
  const stageColors = ["#3B82F6","#06B6D4","#8B5CF6","#FBBF24","#34D399"];

  const getBiggestDrop = () => {
    let max = 0; let stage = "";
    for (let i = 1; i < stages.length; i++) {
      const d = stages[i-1].value - stages[i].value;
      if (d > max) { max = d; stage = stages[i].name; }
    }
    return { stage, drop: max };
  };

  const segmentData = fd ? [
    { seg: "Gen Z", ...fd.byAge.genZ },
    { seg: "Millennials", ...fd.byAge.millennial },
    { seg: "Gen X", ...fd.byAge.genX },
    { seg: "Boomers", ...fd.byAge.boomer },
  ] : [];

  return (
    <div>
      <SectionTitle sub="AIDA funnel — 3-layer analysis: classic, segment breakdown, root cause diagnosis">Brand Funnel</SectionTitle>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {BRANDS.map(b => (
          <button key={b.id} onClick={() => setSelectedBrand(b.id)}
            style={{ background: selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.05)", border: `1px solid ${selectedBrand === b.id ? SEGMENTS[b.category] : "rgba(255,255,255,0.1)"}`, color: selectedBrand === b.id ? "#fff" : "#9CA3AF", borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer" }}>
            {b.name}
          </button>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 4, width: "fit-content" }}>
        {[["classic","Classic AIDA"],["segments","Segment Breakdown"],["diagnosis","Root Cause"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ padding: "7px 18px", borderRadius: 7, border: "none", background: tab === id ? "#1D4ED8" : "transparent", color: tab === id ? "#fff" : "#6B7280", fontSize: 12, fontWeight: tab === id ? 700 : 400, cursor: "pointer" }}>
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: CLASSIC */}
      {tab === "classic" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#F9FAFB", marginBottom: 20 }}>{brand.name} — Consumer Journey</div>
            {stages.map((s, i) => {
              const drop = i > 0 ? stages[i-1].value - s.value : 0;
              return (
                <div key={s.name} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: "#D1D5DB", fontWeight: 600 }}>{s.name}</span>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      {drop > 0 && <span style={{ fontSize: 11, color: "#F87171" }}>−{drop}pp</span>}
                      <span style={{ fontSize: 14, color: stageColors[i], fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{s.value}%</span>
                    </div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 6, height: 10 }}>
                    <div style={{ width: `${s.value}%`, background: stageColors[i], height: "100%", borderRadius: 6 }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 16 }}>FUNNEL QUICK STATS</div>
            {[["End-to-End Conversion", `${((brand.purchase / brand.awareness) * 100).toFixed(1)}%`, "#FBBF24"],
              ["Consideration→Purchase", `${((brand.purchase / brand.consideration) * 100).toFixed(1)}%`, "#3B82F6"],
              ["Biggest Drop Stage", getBiggestDrop().stage + " (−" + getBiggestDrop().drop + "pp)", "#F87171"],
            ].map(([k, v, c]) => (
              <div key={k} style={{ marginBottom: 14, padding: "12px 16px", background: `${c}0d`, border: `1px solid ${c}22`, borderRadius: 10 }}>
                <div style={{ fontSize: 11, color: "#6B7280" }}>{k}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: c, fontFamily: "'IBM Plex Mono', monospace", marginTop: 4 }}>{v}</div>
              </div>
            ))}
            <div style={{ padding: "12px 16px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 10 }}>
              <div style={{ fontSize: 11, color: "#34D399", fontWeight: 700 }}>RECOMMENDED ACTION</div>
              <div style={{ fontSize: 12, color: "#D1D5DB", marginTop: 4, lineHeight: 1.5 }}>{brand.action}</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SEGMENT BREAKDOWN */}
      {tab === "segments" && (
        <div>
          {fd ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>PURCHASE RATE BY AGE GROUP</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={segmentData.map(d => ({ name: d.seg, purchase: d.purchase, awareness: d.awareness }))}>
                    <XAxis dataKey="name" tick={{ fill: "#6B7280", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#6B7280", fontSize: 10 }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} />
                    <Bar dataKey="awareness" fill="rgba(59,130,246,0.3)" name="Awareness" radius={[3,3,0,0]} />
                    <Bar dataKey="purchase" fill="#FBBF24" name="Purchase" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ marginTop: 14 }}>
                  {segmentData.map(d => (
                    <div key={d.seg} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 12, color: "#9CA3AF" }}>{d.seg} full funnel</span>
                        <span style={{ fontSize: 12, color: "#FBBF24", fontFamily: "'IBM Plex Mono', monospace" }}>{((d.purchase / d.awareness) * 100).toFixed(0)}% conv.</span>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 4, height: 4 }}>
                        <div style={{ width: `${(d.purchase / d.awareness) * 100}%`, background: "#FBBF24", height: "100%", borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 12 }}>PURCHASE BY GENDER</div>
                  {[["Female", fd.byGender.female.purchase, "#F472B6"], ["Male", fd.byGender.male.purchase, "#3B82F6"]].map(([g, v, c]) => (
                    <div key={g} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, color: "#9CA3AF" }}>{g}</span>
                        <span style={{ fontSize: 14, color: c, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{v}%</span>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 4, height: 7 }}>
                        <div style={{ width: `${v}%`, background: c, height: "100%", borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 12 }}>PURCHASE BY INCOME TIER</div>
                  {[["High Income", fd.byIncome.high.purchase, "#34D399"], ["Mid Income", fd.byIncome.mid.purchase, "#FBBF24"], ["Low Income", fd.byIncome.low.purchase, "#F87171"]].map(([tier, v, c]) => (
                    <div key={tier} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, color: "#9CA3AF" }}>{tier}</span>
                        <span style={{ fontSize: 14, color: c, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{v}%</span>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 4, height: 7 }}>
                        <div style={{ width: `${v}%`, background: c, height: "100%", borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 12, padding: 24, textAlign: "center" }}>
              <div style={{ fontSize: 14, color: "#FBBF24", marginBottom: 8 }}>Segment data available for: Dove, Omo/Persil, Lux, Sunsilk, Knorr</div>
              <div style={{ fontSize: 12, color: "#9CA3AF" }}>Select one of those brands to view demographic breakdown, or select another brand for Classic AIDA view.</div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ROOT CAUSE DIAGNOSIS */}
      {tab === "diagnosis" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>BRAND vs CATEGORY BENCHMARK</div>
            {fd ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={stages.map((s, i) => ({ stage: s.name.slice(0,4), brand: s.value, benchmark: fd.competitor[s.name.toLowerCase()] || s.value - 5 }))}>
                  <XAxis dataKey="stage" tick={{ fill: "#6B7280", fontSize: 10 }} />
                  <YAxis tick={{ fill: "#6B7280", fontSize: 10 }} domain={[0,100]} />
                  <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="brand" fill={SEGMENTS[brand.category]} name={brand.name} radius={[3,3,0,0]} />
                  <Bar dataKey="benchmark" fill="rgba(107,114,128,0.5)" name="Category Avg" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ fontSize: 12, color: "#6B7280", textAlign: "center", paddingTop: 60 }}>Select Dove, Omo, Lux, Sunsilk or Knorr for benchmark data</div>
            )}
          </div>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>DIAGNOSIS & RECOMMENDATIONS</div>
            <div style={{ marginBottom: 14, padding: "12px 16px", background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#F87171", marginBottom: 6 }}>🔴 PRIMARY BOTTLENECK</div>
              <div style={{ fontSize: 12, color: "#D1D5DB", lineHeight: 1.5 }}>
                {getBiggestDrop().stage} stage has the largest conversion gap at −{getBiggestDrop().drop}pp.
                {getBiggestDrop().stage === "Preference" ? " Likely cause: insufficient brand differentiation vs. alternatives at moment of decision." :
                 getBiggestDrop().stage === "Consideration" ? " Likely cause: low salience or SOV in the category — media investment review required." :
                 getBiggestDrop().stage === "Purchase" ? " Likely cause: distribution or availability gap, or price barrier at shelf." :
                 getBiggestDrop().stage === "Loyalty" ? " Likely cause: weak post-purchase experience or repeat incentive — CRM or loyalty mechanic needed." :
                 " Review brand awareness investment and reach strategy."}
              </div>
            </div>
            {fd && (() => {
              const gaps = stages.map((s, i) => ({
                stage: s.name,
                gap: s.value - (fd.competitor[s.name.toLowerCase()] || s.value)
              })).filter(g => g.gap < 0);
              return gaps.length > 0 ? (
                <div style={{ marginBottom: 14, padding: "12px 16px", background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>⚠️ COMPETITIVE GAPS</div>
                  {gaps.map(g => (
                    <div key={g.stage} style={{ fontSize: 12, color: "#D1D5DB", marginBottom: 4 }}>{g.stage}: {Math.abs(g.gap)}pp below category average</div>
                  ))}
                </div>
              ) : null;
            })()}
            <div style={{ padding: "12px 16px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34D399", marginBottom: 6 }}>✅ STRATEGIC RECOMMENDATION</div>
              <div style={{ fontSize: 12, color: "#D1D5DB", lineHeight: 1.5 }}>{brand.action}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export { FunnelPage };

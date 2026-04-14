import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

import { generateQueries, generateRecommendations, generateBrainInsights, QA_QUESTIONS } from "../data/analyticsEngine.js";
const AIAnalystPage = () => {
  const [activeTab, setActiveTab] = useState("insights");
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [selectedRec, setSelectedRec] = useState(null);
  const [filterLevel, setFilterLevel] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [selectedQA, setSelectedQA] = useState(null);
  const [filterTopic, setFilterTopic] = useState("all");

  const queries = generateQueries(BRANDS);
  const recommendations = generateRecommendations(BRANDS);
  const brainInsights = generateBrainInsights(BRANDS);

  const levelColors = { Critical: "#F87171", Warning: "#FBBF24", Opportunity: "#34D399" };
  const statusColors = { critical: "#F87171", opportunity: "#34D399", defense: "#FBBF24" };
  const statusLabels = { critical: "Emergency Action", opportunity: "Growth Opportunity", defense: "Defensive Play" };
  const signalColors = { positive: "#34D399", negative: "#F87171", warning: "#FBBF24", neutral: "#60A5FA" };
  const topicColors = { Growth: "#34D399", Funnel: "#FBBF24", Investment: "#F87171", Profitability: "#10B981", Loyalty: "#818CF8", Portfolio: "#3B82F6", Geography: "#06B6D4" };

  const filteredQueries = queries.filter(q =>
    (filterLevel === "all" || q.level === filterLevel) &&
    (filterCat === "all" || q.category === filterCat)
  );

  const uniqueCategories = [...new Set(queries.map(q => q.category))];
  const uniqueTopics = [...new Set(QA_QUESTIONS.map(q => q.topic))];
  const filteredQA = QA_QUESTIONS.filter(q => filterTopic === "all" || q.topic === filterTopic);

  return (
    <div>
      <SectionTitle sub="Rule-based query engine · Action plan system · Portfolio insight analysis">
        Analytics Engine
      </SectionTitle>

      {/* KPI Strip */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 24 }}>
        <StatCard label="Critical Signals" value={queries.filter(q=>q.level==="Critical").length} sub="Immediate action" color="#F87171" />
        <StatCard label="Warnings" value={queries.filter(q=>q.level==="Warning").length} sub="Within 30 days" color="#FBBF24" />
        <StatCard label="Opportunities" value={queries.filter(q=>q.level==="Opportunity").length} sub="Growth signals" color="#34D399" />
        <StatCard label="Action Plans" value={recommendations.length} sub="Strategic playbooks" color="#818CF8" />
        <StatCard label="Portfolio Health" value={`${brainInsights.portfolio.avgUSG.toFixed(1)}%`} sub="Avg USG" color="#60A5FA" />
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 5, width: "fit-content" }}>
        {[["insights","📊 Portfolio Insights","#60A5FA"],["query","🔍 Smart Query","#FBBF24"],["recs","💡 Action Plans","#818CF8"],["qa","❓ Q&A","#34D399"]].map(([id, label, color]) => (
          <button key={id} onClick={() => setActiveTab(id)}
            style={{ padding: "9px 22px", borderRadius: 8, border: "none", background: activeTab === id ? `${color}22` : "transparent", color: activeTab === id ? color : "#6B7280", fontSize: 13, fontWeight: activeTab === id ? 700 : 400, cursor: "pointer", borderBottom: activeTab === id ? `2px solid ${color}` : "2px solid transparent", transition: "all 0.15s" }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── PORTFOLIO INSIGHTS MODULE ─────────────────────────────────────── */}
      {activeTab === "insights" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
            {[
              ["Total Revenue", `€${brainInsights.portfolio.totalRev.toFixed(1)}B`, "#34D399"],
              ["Avg NPS", brainInsights.portfolio.avgNPS.toFixed(0), "#818CF8"],
              ["Avg Margin", `${brainInsights.portfolio.avgMargin.toFixed(1)}%`, "#FBBF24"],
              ["Star Brands", `${brainInsights.portfolio.starCount}/30`, "#60A5FA"],
            ].map(([l,v,c]) => (
              <div key={l} style={{ background: `${c}0f`, border: `1px solid ${c}30`, borderRadius: 12, padding: "16px 20px" }}>
                <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.07em" }}>{l}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: c, fontFamily: "'IBM Plex Mono', monospace" }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            {brainInsights.keyFindings.map((f, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${signalColors[f.signal]}25`, borderLeft: `4px solid ${signalColors[f.signal]}`, borderRadius: 12, padding: 20 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontSize: 20 }}>{f.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#F9FAFB" }}>{f.title}</span>
                  <span style={{ marginLeft: "auto", fontSize: 9, color: signalColors[f.signal], background: `${signalColors[f.signal]}18`, padding: "2px 6px", borderRadius: 4, fontWeight: 700 }}>{f.signal.toUpperCase()}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "#C9D1D9", lineHeight: 1.7 }}>{f.finding}</p>
              </div>
            ))}
          </div>

          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20, marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.07em" }}>Category Performance Comparison</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr>
                    {["Category", "Brands", "Total Revenue", "Avg USG", "Avg NPS", "Avg Margin", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "8px 14px", color: "#6B7280", fontSize: 11, fontWeight: 600, borderBottom: "1px solid rgba(255,255,255,0.07)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(brainInsights.categoryPerf).map(([cat, data]) => {
                    const avgUSG = data.usg / data.count;
                    const avgNPS = data.nps / data.count;
                    const perf = avgUSG > 5 ? { label: "Strong", color: "#34D399" } : avgUSG > 2 ? { label: "Moderate", color: "#FBBF24" } : { label: "Weak", color: "#F87171" };
                    return (
                      <tr key={cat} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ padding: "12px 14px" }}><Badge text={cat} color={SEGMENTS[cat]} /></td>
                        <td style={{ padding: "12px 14px", color: "#9CA3AF", fontFamily: "'IBM Plex Mono', monospace" }}>{data.count}</td>
                        <td style={{ padding: "12px 14px", color: "#34D399", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700 }}>€{data.rev.toFixed(1)}B</td>
                        <td style={{ padding: "12px 14px", color: avgUSG > 0 ? "#34D399" : "#F87171", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700 }}>{avgUSG.toFixed(1)}%</td>
                        <td style={{ padding: "12px 14px", color: "#818CF8", fontFamily: "'IBM Plex Mono', monospace" }}>{avgNPS.toFixed(0)}</td>
                        <td style={{ padding: "12px 14px", color: "#FBBF24", fontFamily: "'IBM Plex Mono', monospace" }}>{(BRANDS.filter(b=>b.category===cat).reduce((s,b)=>s+b.margin,0)/data.count).toFixed(1)}%</td>
                        <td style={{ padding: "12px 14px" }}><Badge text={perf.label} color={perf.color} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#34D399", marginBottom: 14 }}>🏆 Top CLV Brands</div>
              {brainInsights.topCLV.map((b, i) => (
                <div key={b.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: i===0?"#FBBF24":i===1?"#9CA3AF":"#92400E", display:"flex", alignItems:"center", justifyContent:"center", fontSize: 11, fontWeight: 800, color: "#0D1117", flexShrink: 0 }}>{i+1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#F9FAFB", fontWeight: 600 }}>{b.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{b.category}</div>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#34D399", fontFamily: "'IBM Plex Mono', monospace" }}>€{b.clv}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#F87171", marginBottom: 14 }}>⚡ Lowest USG Brands</div>
              {brainInsights.bottomUSG.map((b, i) => (
                <div key={b.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 6, background: "rgba(248,113,113,0.15)", border: "1px solid rgba(248,113,113,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize: 11, fontWeight: 800, color: "#F87171", flexShrink: 0 }}>{i+1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#F9FAFB", fontWeight: 600 }}>{b.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{b.category} · {b.bcg}</div>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: b.usg < 0 ? "#F87171" : "#FBBF24", fontFamily: "'IBM Plex Mono', monospace" }}>{b.usg > 0 ? "+" : ""}{b.usg}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── SMART QUERY MODULE ─────────────────────────────────────────────── */}
      {activeTab === "query" && (
        <div>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#6B7280" }}>Level:</span>
            {["all", "Critical", "Warning", "Opportunity"].map(l => (
              <button key={l} onClick={() => setFilterLevel(l)}
                style={{ padding: "4px 14px", borderRadius: 6, border: `1px solid ${filterLevel===l ? (levelColors[l]||"#60A5FA") : "rgba(255,255,255,0.1)"}`, background: filterLevel===l ? `${(levelColors[l]||"#60A5FA")}18` : "transparent", color: filterLevel===l ? (levelColors[l]||"#60A5FA") : "#6B7280", fontSize: 11, cursor: "pointer", fontWeight: filterLevel===l ? 700 : 400 }}>
                {l === "all" ? "All" : l}
              </button>
            ))}
            <span style={{ fontSize: 12, color: "#6B7280", marginLeft: 8 }}>Topic:</span>
            {["all", ...uniqueCategories].map(c => (
              <button key={c} onClick={() => setFilterCat(c)}
                style={{ padding: "4px 14px", borderRadius: 6, border: `1px solid ${filterCat===c ? "#60A5FA" : "rgba(255,255,255,0.1)"}`, background: filterCat===c ? "rgba(96,165,250,0.15)" : "transparent", color: filterCat===c ? "#60A5FA" : "#6B7280", fontSize: 11, cursor: "pointer", fontWeight: filterCat===c ? 700 : 400 }}>
                {c === "all" ? "All" : c}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: selectedQuery !== null ? "1fr 1fr" : "1fr", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filteredQueries.map((q, i) => {
                const color = levelColors[q.level];
                const isSelected = selectedQuery === i;
                return (
                  <div key={q.id} onClick={() => setSelectedQuery(isSelected ? null : i)}
                    style={{ background: isSelected ? `${color}0f` : "rgba(255,255,255,0.03)", border: `1px solid ${isSelected ? color+"55" : "rgba(255,255,255,0.07)"}`, borderLeft: `4px solid ${color}`, borderRadius: 12, padding: "16px 20px", cursor: "pointer", transition: "all 0.15s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                        <Badge text={q.level} color={color} />
                        <Badge text={q.category} color="#60A5FA" />
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#F9FAFB" }}>{q.brand}</span>
                      </div>
                      <span style={{ fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", color, background: `${color}15`, padding: "2px 8px", borderRadius: 5, flexShrink: 0 }}>{q.metric}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: "#C9D1D9", lineHeight: 1.6 }}>{q.question}</p>
                    {isSelected && <div style={{ marginTop: 4, fontSize: 11, color: "#60A5FA" }}>← See details on the right</div>}
                  </div>
                );
              })}
              {filteredQueries.length === 0 && (
                <div style={{ textAlign: "center", padding: 40, color: "#4B5563", fontSize: 13 }}>No queries match the selected filters.</div>
              )}
            </div>

            {selectedQuery !== null && filteredQueries[selectedQuery] && (() => {
              const q = filteredQueries[selectedQuery];
              const color = levelColors[q.level];
              return (
                <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}33`, borderRadius: 14, padding: 24, position: "sticky", top: 0, alignSelf: "start" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                    <Badge text={q.level} color={color} />
                    <Badge text={q.category} color="#60A5FA" />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#F9FAFB", marginBottom: 6 }}>{q.brand}</div>
                  <div style={{ fontSize: 13, fontFamily: "'IBM Plex Mono', monospace", color, marginBottom: 20 }}>{q.metric}</div>
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Diagnostic</div>
                    <p style={{ margin: 0, fontSize: 13, color: "#C9D1D9", lineHeight: 1.7, background: "rgba(255,255,255,0.03)", padding: "12px 16px", borderRadius: 8, borderLeft: `3px solid ${color}` }}>{q.diagnostic}</p>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Investigation Questions</div>
                    {q.probe.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10, padding: "10px 14px", background: `${color}08`, border: `1px solid ${color}20`, borderRadius: 8 }}>
                        <span style={{ fontSize: 14, color, flexShrink: 0 }}>?</span>
                        <span style={{ fontSize: 13, color: "#D1D5DB", lineHeight: 1.5 }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ── ACTION PLANS MODULE ────────────────────────────────────────────── */}
      {activeTab === "recs" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: selectedRec !== null ? "1fr 1fr" : "1fr", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["critical","opportunity","defense"].map(status => {
                const group = recommendations.filter(r => r.status === status);
                if (group.length === 0) return null;
                const color = statusColors[status];
                return (
                  <div key={status}>
                    <div style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10, marginTop: 4 }}>
                      {status === "critical" ? "🔴" : status === "opportunity" ? "🟢" : "🟡"} {statusLabels[status]} ({group.length})
                    </div>
                    {group.map((rec, i) => {
                      const globalIdx = recommendations.indexOf(rec);
                      const isSelected = selectedRec === globalIdx;
                      return (
                        <div key={i} onClick={() => setSelectedRec(isSelected ? null : globalIdx)}
                          style={{ background: isSelected ? `${color}0f` : "rgba(255,255,255,0.03)", border: `1px solid ${isSelected ? color+"55" : "rgba(255,255,255,0.07)"}`, borderRadius: 12, padding: "16px 20px", cursor: "pointer", marginBottom: 10, transition: "all 0.15s" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              <span style={{ fontSize: 15, fontWeight: 700, color: "#F9FAFB" }}>{rec.brand}</span>
                              <Badge text={rec.category} color={SEGMENTS[rec.category]} />
                              <Badge text={rec.bcg} color="#818CF8" />
                            </div>
                            <span style={{ fontSize: 11, color, background: `${color}15`, padding: "2px 8px", borderRadius: 5, fontWeight: 700 }}>{rec.horizon}</span>
                          </div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {rec.actions.map((a, j) => (
                              <span key={j} style={{ fontSize: 10, color: "#60A5FA", background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.2)", borderRadius: 4, padding: "2px 8px", fontWeight: 600 }}>{a.type}</span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {selectedRec !== null && recommendations[selectedRec] && (() => {
              const rec = recommendations[selectedRec];
              const color = statusColors[rec.status];
              const priorityColors = { P1: "#F87171", P2: "#FBBF24", P3: "#34D399" };
              return (
                <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}33`, borderRadius: 14, padding: 24, alignSelf: "start", position: "sticky", top: 0 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    <Badge text={statusLabels[rec.status]} color={color} />
                    <Badge text={rec.horizon} color="#60A5FA" />
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#F9FAFB", marginBottom: 4 }}>{rec.brand}</div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
                    <Badge text={rec.category} color={SEGMENTS[rec.category]} />
                    <Badge text={rec.bcg} color="#818CF8" />
                  </div>
                  <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Action Plan</div>
                  {rec.actions.map((action, i) => (
                    <div key={i} style={{ marginBottom: 14, padding: "14px 16px", background: `${priorityColors[action.priority]}08`, border: `1px solid ${priorityColors[action.priority]}25`, borderRadius: 10 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                        <span style={{ fontSize: 10, fontWeight: 800, color: priorityColors[action.priority], background: `${priorityColors[action.priority]}20`, padding: "2px 8px", borderRadius: 4 }}>{action.priority}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#60A5FA" }}>{action.type}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: 13, color: "#D1D5DB", lineHeight: 1.6 }}>{action.text}</p>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 8, fontSize: 11, color: "#4B5563", lineHeight: 1.6 }}>
                    ⏱ Recommendation time horizon: <span style={{ color: "#60A5FA", fontWeight: 600 }}>{rec.horizon}</span> · Rule-based brand data analysis
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ── Q&A MODULE ─────────────────────────────────────────────────────── */}
      {activeTab === "qa" && (
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#6B7280" }}>Topic:</span>
            {["all", ...uniqueTopics].map(t => {
              const tc = topicColors[t] || "#60A5FA";
              return (
                <button key={t} onClick={() => setFilterTopic(t)}
                  style={{ padding: "4px 14px", borderRadius: 6, border: `1px solid ${filterTopic===t ? tc : "rgba(255,255,255,0.1)"}`, background: filterTopic===t ? `${tc}18` : "transparent", color: filterTopic===t ? tc : "#6B7280", fontSize: 11, cursor: "pointer", fontWeight: filterTopic===t ? 700 : 400 }}>
                  {t === "all" ? "All Topics" : t}
                </button>
              );
            })}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: selectedQA !== null ? "5fr 6fr" : "1fr 1fr", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{filteredQA.length} Questions Available</div>
              {filteredQA.map((q) => {
                const isSelected = selectedQA === q.id;
                const topicColor = topicColors[q.topic] || "#60A5FA";
                return (
                  <div key={q.id} onClick={() => setSelectedQA(isSelected ? null : q.id)}
                    style={{ background: isSelected ? `${topicColor}0f` : "rgba(255,255,255,0.03)", border: `1px solid ${isSelected ? topicColor+"44" : "rgba(255,255,255,0.07)"}`, borderRadius: 12, padding: "14px 18px", cursor: "pointer", transition: "all 0.15s" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                      <Badge text={q.topic} color={topicColor} />
                      {isSelected && <span style={{ fontSize: 10, color: topicColor, marginLeft: "auto" }}>▶ Active</span>}
                    </div>
                    <div style={{ fontSize: 13, color: "#F9FAFB", fontWeight: 600, lineHeight: 1.5 }}>{q.question}</div>
                    <div style={{ fontSize: 10, color: "#4B5563", marginTop: 6, fontFamily: "'IBM Plex Mono', monospace" }}>{q.rule}</div>
                  </div>
                );
              })}
            </div>

            {selectedQA ? (() => {
              const qDef = QA_QUESTIONS.find(q => q.id === selectedQA);
              if (!qDef) return null;
              const answer = qDef.answer(BRANDS);
              const topicColor = topicColors[qDef.topic] || "#60A5FA";
              return (
                <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${topicColor}33`, borderRadius: 14, padding: 24, alignSelf: "start", position: "sticky", top: 0 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                    <Badge text={qDef.topic} color={topicColor} />
                    <span style={{ fontSize: 10, color: "#4B5563", alignSelf: "center", fontFamily: "'IBM Plex Mono', monospace" }}>Rule-based analysis</span>
                  </div>
                  <div style={{ fontSize: 14, color: "#F9FAFB", fontWeight: 700, marginBottom: 6, lineHeight: 1.4 }}>{qDef.question}</div>
                  <div style={{ fontSize: 10, color: "#4B5563", fontFamily: "'IBM Plex Mono', monospace", marginBottom: 20, padding: "6px 10px", background: "rgba(255,255,255,0.03)", borderRadius: 6 }}>{qDef.rule}</div>

                  <div style={{ padding: "12px 16px", background: `${topicColor}0d`, border: `1px solid ${topicColor}30`, borderRadius: 10, marginBottom: 16 }}>
                    <div style={{ fontSize: 11, color: topicColor, fontWeight: 700, marginBottom: 4 }}>ANALYSIS RESULT</div>
                    <div style={{ fontSize: 14, color: "#F9FAFB", fontWeight: 600 }}>{answer.headline}</div>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Data Breakdown</div>
                    <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "14px 16px" }}>
                      {answer.body.split("\n").map((line, i) => (
                        <div key={i} style={{ fontSize: 12, color: line.startsWith("•") || /^\d+\./.test(line) ? "#D1D5DB" : "#9CA3AF", lineHeight: 1.7 }}>{line || "\u00a0"}</div>
                      ))}
                    </div>
                  </div>

                  {answer.dataPoints && answer.dataPoints.length > 0 && (
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Quick Metrics</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {answer.dataPoints.slice(0,5).map((dp, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 11, color: "#9CA3AF", minWidth: 100 }}>{dp.label}</span>
                            <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 3, height: 5 }}>
                              <div style={{ width: `${Math.min(Math.abs(dp.value) * 1.2, 100)}%`, background: dp.color, height: "100%", borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: 11, color: dp.color, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, minWidth: 36, textAlign: "right" }}>{dp.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Follow-up Questions</div>
                    {answer.followUp.map((fq, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8, padding: "8px 12px", background: `${topicColor}08`, border: `1px solid ${topicColor}20`, borderRadius: 8 }}>
                        <span style={{ fontSize: 12, color: topicColor, flexShrink: 0 }}>→</span>
                        <span style={{ fontSize: 12, color: "#C9D1D9" }}>{fq}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })() : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 14, padding: 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 12 }}>
                <div style={{ fontSize: 36 }}>❓</div>
                <div style={{ fontSize: 14, color: "#4B5563", fontWeight: 600 }}>Select a question</div>
                <div style={{ fontSize: 12, color: "#374151" }}>Click any question card on the left to get a rule-based answer derived from the 30-brand portfolio dataset</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};



export { AIAnalystPage };

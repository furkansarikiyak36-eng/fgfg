import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell, Legend } from "recharts";
import { BRANDS } from "../data/brands.js";
import { SEGMENTS, BCG_COLORS, FINANCIALS, COUNTRIES, ESG_DATA, COMPETITOR_RADAR, AI_ALERTS } from "../data/constants.js";
import { StatCard, Badge, SectionTitle, Card, CardLabel, BrandPill, ProgressBar } from "../components/UI.jsx";
import { COLORS, FONT, RADIUS } from "../theme.js";

const OverviewPage = ({ effectiveBrands = BRANDS, simEnabled = false, uploads = [], onUpload, onDeleteUpload }) => {
  const avgUSG = (effectiveBrands.reduce((s, b) => s + b.usg, 0) / effectiveBrands.length).toFixed(1);
  const stars = effectiveBrands.filter(b => b.bcg === "Star").length;
  const strong = effectiveBrands.filter(b => b.status === "Strong").length;
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const FILE_TYPES = {
    report: { exts: ["pdf","doc","docx","ppt","pptx","xlsx","csv","txt"], icon: "📄", color: "#3B82F6", label: "Report" },
    video:  { exts: ["mp4","mov","avi","webm","mkv"],                    icon: "🎬", color: "#F472B6", label: "Video"  },
    image:  { exts: ["png","jpg","jpeg","gif","webp","svg"],             icon: "🖼", color: "#34D399", label: "Image"  },
  };

  const detectType = (name) => {
    const ext = name.split(".").pop().toLowerCase();
    for (const [type, cfg] of Object.entries(FILE_TYPES)) {
      if (cfg.exts.includes(ext)) return type;
    }
    return "report";
  };

  const handleFiles = (files) => {
    Array.from(files).forEach(file => {
      const type = detectType(file.name);
      const url = URL.createObjectURL(file);
      onUpload && onUpload({ id: Date.now() + Math.random(), name: file.name, type, url, size: file.size, date: new Date().toLocaleDateString("tr-TR") });
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const fmtSize = (bytes) => bytes > 1048576 ? (bytes/1048576).toFixed(1)+"MB" : (bytes/1024).toFixed(0)+"KB";

  const TIMELINE = [
    { year: "2019", event: "Unilever Future Fit Strategy", note: "12 Power Brands divested, focus on 30 high-growth platforms" },
    { year: "2021", event: "Compass Strategy Launch", note: "Portfolio reshaping: beauty & wellbeing becomes largest division" },
    { year: "2022", event: "€670M Efficiency Programme", note: "400 fewer brands, 6-category simplification" },
    { year: "2023", event: "Hein Schumacher CEO", note: "Performance culture shift, results-first mandate" },
    { year: "2024", event: "Power Brands Acceleration", note: "30 Power Brands delivering 75%+ of revenue" },
    { year: "2025", event: "Growth Action Plan", note: "Volume-led USG, D2C and digital commerce scaling" },
  ];

  return (
    <div>
      <SectionTitle sub="Executive snapshot — 30 Power Brands performance at a glance">Overview</SectionTitle>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
        <StatCard label="FY2024 Revenue" value="€60.8B" sub="+2.0% vs FY2023" color="#34D399" />
        <StatCard label="Avg. Organic Growth" value={`${avgUSG}%`} sub="Underlying Sales Growth" color="#FBBF24" />
        <StatCard label="BCG Stars" value={`${stars}/30`} sub="High-growth, high-share" color="#818CF8" />
        <StatCard label="Portfolio Health" value={`${strong}/30`} sub="Brands rated Strong" color="#3B82F6" />
        <StatCard label="EBIT Margin" value="16.8%" sub="FY2024 reported" color="#F472B6" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>REVENUE TREND BY SEGMENT (€B)</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={FINANCIALS.revenue.slice(-4)}>
              <XAxis dataKey="year" tick={{ fill: "#6B7280", fontSize: 11 }} />
              <YAxis tick={{ fill: "#6B7280", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#1F2937", border: "none", borderRadius: 8, color: "#F9FAFB" }} />
              <Bar dataKey="beauty" stackId="a" fill="#3B82F6" name="Beauty" />
              <Bar dataKey="personal" stackId="a" fill="#06B6D4" name="Personal Care" />
              <Bar dataKey="home" stackId="a" fill="#10B981" name="Home Care" />
              <Bar dataKey="foods" stackId="a" fill="#F59E0B" name="Foods" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>PORTFOLIO BCG DISTRIBUTION {simEnabled && <span style={{ fontSize: 10, color: "#A78BFA", fontWeight: 400 }}>⚡ Simulated</span>}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {Object.entries(BCG_COLORS).map(([label, color]) => {
              const count = effectiveBrands.filter(b => b.bcg === label).length;
              return (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <div style={{ fontSize: 13, color: "#D1D5DB", width: 120 }}>{label}</div>
                  <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 8 }}>
                    <div style={{ width: `${(count / effectiveBrands.length) * 100}%`, background: color, height: "100%", borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 13, color, fontWeight: 700, minWidth: 24 }}>{count}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 20, padding: "12px 16px", background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>⚡ KEY STRATEGIC INSIGHT</div>
            <div style={{ fontSize: 12, color: "#D1D5DB", lineHeight: 1.6 }}>Power Brands deliver 75%+ of revenue. Nutrafol, Liquid I.V. and Pukka are high-velocity emerging platforms. Lipton and Lux require Q3 intervention plans.</div>
          </div>
        </div>
      </div>

      {/* SOLUTION ARCHITECTURE + UPLOAD PORTAL */}
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20, marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF" }}>PLATFORM SOLUTION ARCHITECTURE</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {uploads.length > 0 && (
              <div style={{ fontSize: 10, color: "#34D399", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 6, padding: "2px 8px", fontWeight: 700 }}>
                {uploads.length} file{uploads.length > 1 ? "s" : ""} attached
              </div>
            )}
            <button onClick={() => fileInputRef.current?.click()}
              style={{ fontSize: 11, color: "#60A5FA", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 7, padding: "4px 12px", cursor: "pointer", fontWeight: 600 }}>
              + Upload
            </button>
            <input ref={fileInputRef} type="file" multiple accept="*/*" style={{ display: "none" }} onChange={e => { handleFiles(e.target.files); e.target.value = ""; }} />
          </div>
        </div>

        {/* Architecture flow */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 14 }}>
          {[["Brand Data Layer", "30 brands × 40+ fields", "#3B82F6"], ["→", "", ""], ["Analytics Engine", "BCG · Funnel · Radar · Simulation", "#06B6D4"], ["→", "", ""], ["AI Intelligence", "Rule-based alerts + AI Analyst", "#8B5CF6"], ["→", "", ""], ["Decision Layer", "Exec dashboard · Country analytics", "#34D399"]].map(([t, d, c], i) => (
            t === "→" ? <div key={i} style={{ color: "#374151", fontSize: 18 }}>→</div> :
            <div key={t} style={{ background: `${c}11`, border: `1px solid ${c}33`, borderRadius: 10, padding: "10px 16px", flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{t}</div>
              <div style={{ fontSize: 11, color: "#6B7280", marginTop: 3 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.7, marginBottom: uploads.length > 0 ? 16 : 0 }}>
          Built on React + Recharts. Stateless data layer designed for drop-in Supabase or REST API replacement. 12 analytical modules powered by a single 30-brand data model — extending to real-time requires no architectural changes.
        </div>

        {/* Drop zone — shown when no uploads yet */}
        {uploads.length === 0 && (
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            style={{
              marginTop: 14,
              border: `1.5px dashed ${dragOver ? "#60A5FA" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 10,
              padding: "18px 20px",
              textAlign: "center",
              cursor: "pointer",
              background: dragOver ? "rgba(59,130,246,0.06)" : "rgba(255,255,255,0.01)",
              transition: "all 0.15s",
            }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>📎</div>
            <div style={{ fontSize: 12, color: "#6B7280" }}>Drop reports, videos or images here — they'll appear as solution assets below</div>
            <div style={{ fontSize: 11, color: "#374151", marginTop: 4 }}>PDF · DOCX · PPTX · MP4 · PNG · JPG · and more</div>
          </div>
        )}

        {/* Uploaded files grid */}
        {uploads.length > 0 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
              Solution Assets
            </div>
            {/* Tabs by type */}
            {["report","video","image"].map(type => {
              const group = uploads.filter(u => u.type === type);
              if (group.length === 0) return null;
              const cfg = FILE_TYPES[type];
              return (
                <div key={type} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: cfg.color, fontWeight: 700, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{cfg.icon}</span>
                    <span>{cfg.label.toUpperCase()}S</span>
                    <span style={{ background: `${cfg.color}22`, border: `1px solid ${cfg.color}44`, borderRadius: 4, padding: "1px 6px", fontSize: 10 }}>{group.length}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
                    {group.map(file => (
                      <div key={file.id} style={{
                        background: `${cfg.color}09`,
                        border: `1px solid ${cfg.color}2a`,
                        borderRadius: 9,
                        padding: "10px 12px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                        position: "relative",
                      }}>
                        {/* Preview for images */}
                        {file.type === "image" && (
                          <img src={file.url} alt={file.name}
                            style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 6, marginBottom: 4, border: "1px solid rgba(255,255,255,0.07)" }} />
                        )}
                        {/* Preview for video */}
                        {file.type === "video" && (
                          <video src={file.url} controls style={{ width: "100%", height: 80, borderRadius: 6, marginBottom: 4, background: "#000" }} />
                        )}
                        {/* Report icon */}
                        {file.type === "report" && (
                          <div style={{ fontSize: 24, marginBottom: 2 }}>{cfg.icon}</div>
                        )}
                        <div style={{ fontSize: 12, color: "#D1D5DB", fontWeight: 600, wordBreak: "break-all", lineHeight: 1.3 }}>{file.name}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: 10, color: "#6B7280" }}>{fmtSize(file.size)} · {file.date}</span>
                          <div style={{ display: "flex", gap: 4 }}>
                            {file.type === "report" && (
                              <a href={file.url} download={file.name}
                                style={{ fontSize: 10, color: cfg.color, background: `${cfg.color}15`, border: `1px solid ${cfg.color}33`, borderRadius: 4, padding: "2px 6px", textDecoration: "none", cursor: "pointer" }}>
                                ↓
                              </a>
                            )}
                            <button onClick={() => onDeleteUpload && onDeleteUpload(file.id)}
                              style={{ fontSize: 10, color: "#F87171", background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 4, padding: "2px 6px", cursor: "pointer" }}>
                              ×
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Add more drop zone at bottom */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: `1px dashed ${dragOver ? "#60A5FA" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 8,
                padding: "10px",
                textAlign: "center",
                cursor: "pointer",
                background: dragOver ? "rgba(59,130,246,0.05)" : "transparent",
                fontSize: 11,
                color: "#4B5563",
                transition: "all 0.15s",
                marginTop: 4,
              }}>
              + Drop more files
            </div>
          </div>
        )}
      </div>

      {/* KEY INSIGHTS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 14 }}>KEY INSIGHTS — FY2024</div>
          {[["🚀 Acceleration Plays", "Hellmann's (+8.4% USG), Nutrafol (+28%), Liquid I.V. (+23%), Pukka (+14%) are portfolio growth engines.", "#34D399"],
            ["⚠️ Intervention Required", "Lipton (-0.8% USG), Lux (funnel -14pts), TRESemmé (NPS 18pts below avg) need structural fixes.", "#F87171"],
            ["💡 Premium Opportunity", "Dermalogica, Maille and Nutrafol achieving 42–48% margins — premium-mix shift could add 200bps to group EBIT.", "#FBBF24"],
            ["🌍 Emerging Market Alpha", "India, Nigeria, Indonesia collectively represent 40%+ of growth potential. Surf Excel and Lifebuoy are key vectors.", "#818CF8"],
          ].map(([t, d, c]) => (
            <div key={t} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: c, marginBottom: 4 }}>{t}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF", lineHeight: 1.5 }}>{d}</div>
            </div>
          ))}
        </div>

        {/* STRATEGIC TIMELINE */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#9CA3AF", marginBottom: 2 }}>STRATEGIC TIMELINE</div>
          <div style={{ fontSize: 10, color: "#4B5563", marginBottom: 12 }}>Revenue milestones & strategy events 2019–2025</div>
          {/* Revenue sparkline bars */}
          <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 36, marginBottom: 6, padding: "0 2px" }}>
            {FINANCIALS.revenue.map((r, i) => {
              const max = Math.max(...FINANCIALS.revenue.map(x => x.total));
              const h = Math.round((r.total / max) * 100);
              const isLast = i === FINANCIALS.revenue.length - 1;
              return (
                <div key={r.year} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
                  <div style={{ width: "80%", background: isLast ? "#34D399" : "rgba(59,130,246,0.35)", borderRadius: "2px 2px 0 0", height: `${h}%`, minHeight: 4, transition: "height 0.4s" }} />
                </div>
              );
            })}
          </div>
          {/* Timeline connector + dots */}
          <div style={{ position: "relative", display: "flex", marginBottom: 4 }}>
            <div style={{ position: "absolute", top: 5, left: "4%", right: "4%", height: 2, background: "linear-gradient(90deg, #3B82F6, #34D399)", borderRadius: 2 }} />
            {TIMELINE.map((t, i) => (
              <div key={t.year} style={{ flex: 1, display: "flex", justifyContent: "center", position: "relative", zIndex: 1 }}>
                <div style={{ width: i === TIMELINE.length - 1 ? 12 : 8, height: i === TIMELINE.length - 1 ? 12 : 8, borderRadius: "50%", background: i === TIMELINE.length - 1 ? "#34D399" : "#3B82F6", border: "2px solid #0D1117", boxShadow: i === TIMELINE.length - 1 ? "0 0 8px #34D39966" : "none" }} />
              </div>
            ))}
          </div>
          {/* Year labels */}
          <div style={{ display: "flex", marginBottom: 14 }}>
            {TIMELINE.map((t, i) => (
              <div key={t.year} style={{ flex: 1, textAlign: "center", fontSize: 9, color: i === TIMELINE.length - 1 ? "#34D399" : "#3B82F6", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700 }}>{t.year}</div>
            ))}
          </div>
          {/* Event list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {TIMELINE.map((t, i) => {
              const rev = FINANCIALS.revenue.find(r => r.year === t.year);
              return (
                <div key={t.year} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "6px 8px", borderRadius: 7, background: i === TIMELINE.length - 1 ? "rgba(52,211,153,0.06)" : "rgba(255,255,255,0.02)", borderLeft: `2px solid ${i === TIMELINE.length - 1 ? "#34D399" : "rgba(59,130,246,0.3)"}` }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: i === TIMELINE.length - 1 ? "#34D399" : "#3B82F6", fontFamily: "'IBM Plex Mono', monospace", minWidth: 28, flexShrink: 0 }}>{t.year}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#D1D5DB" }}>{t.event}</div>
                    <div style={{ fontSize: 10, color: "#6B7280", marginTop: 1 }}>{t.note}</div>
                  </div>
                  {rev && <span style={{ fontSize: 9, color: "#34D399", fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0, alignSelf: "center" }}>€{rev.total}B</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {[
          { label: "Critical Alerts", count: AI_ALERTS.filter(a => a.level === "Critical").length, color: "#F87171", bg: "rgba(248,113,113,0.1)" },
          { label: "Watch Brands", count: effectiveBrands.filter(b => b.status === "Watch").length, color: "#FBBF24", bg: "rgba(251,191,36,0.1)" },
          { label: "Growth Opportunities", count: AI_ALERTS.filter(a => a.level === "Opportunity").length, color: "#34D399", bg: "rgba(52,211,153,0.1)" },
        ].map(item => (
          <div key={item.label} style={{ background: item.bg, border: `1px solid ${item.color}22`, borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: item.color, fontFamily: "'IBM Plex Mono', monospace" }}>{item.count}</div>
            <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};


export { OverviewPage };

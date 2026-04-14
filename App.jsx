import { useState } from "react";
import { BRANDS } from "./data/brands.js";
import { SEGMENTS, ROLES, NAV_ITEMS } from "./data/constants.js";
import { COLORS, FONT } from "./theme.js";

import { OverviewPage }        from "./pages/OverviewPage.jsx";
import { BrandPortfolioPage }  from "./pages/BrandPortfolioPage.jsx";
import { FinancialsPage }      from "./pages/FinancialsPage.jsx";
import { BCGPage }             from "./pages/BCGPage.jsx";
import { CompetitionPage }     from "./pages/CompetitionPage.jsx";
import { FunnelPage }          from "./pages/FunnelPage.jsx";
import { SimulationStudio }    from "./pages/SimulationStudio.jsx";
import { PerceptionPage }      from "./pages/PerceptionPage.jsx";
import { CountryPage }         from "./pages/CountryPage.jsx";
import { ESGPage }             from "./pages/ESGPage.jsx";
import { PersonaPage }         from "./pages/PersonaPage.jsx";
import { AIAnalystPage }       from "./pages/AIAnalystPage.jsx";

const mobileStyles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;700&family=IBM+Plex+Sans:wght@400;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; background: #0D1117; color: #F9FAFB; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 3px; }
  button { touch-action: manipulation; }

  .sidebar-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 199; }
  .sidebar-overlay.open { display: block; }

  @media (max-width: 768px) {
    .hamburger { display: flex !important; }
    .sidebar {
      position: fixed !important;
      left: 0; top: 0; bottom: 0;
      z-index: 200;
      width: 260px !important;
      transform: translateX(-100%);
      transition: transform 0.25s ease;
    }
    .sidebar.open { transform: translateX(0); }
    .role-banner-actions { display: none !important; }
    .page-pad { padding: 20px 16px !important; }
    .footer-links { display: none !important; }
    .resp-grid-2 { grid-template-columns: 1fr !important; }
    .resp-grid-3 { grid-template-columns: 1fr 1fr !important; }
    .resp-grid-4 { grid-template-columns: 1fr 1fr !important; }
    .resp-flex { flex-direction: column !important; }
  }
  @media (max-width: 480px) {
    .resp-grid-3 { grid-template-columns: 1fr !important; }
    .resp-grid-4 { grid-template-columns: 1fr !important; }
  }
`;

export default function App() {
  const [page, setPage]                  = useState("overview");
  const [selectedBrand, setSelectedBrand] = useState(1);
  const [simEnabled, setSimEnabled]      = useState(false);
  const [simState, setSimState]          = useState(null);
  const [userRole, setUserRole]          = useState("brandManager");
  const [uploads, setUploads]            = useState([]);
  const [sidebarOpen, setSidebarOpen]    = useState(false);

  const handleUpload       = (file) => setUploads(prev => [...prev, file]);
  const handleDeleteUpload = (id)   => setUploads(prev => prev.filter(f => f.id !== id));

  const handleRoleChange = (role) => {
    setUserRole(role);
    setPage(ROLES[role].defaultPage);
    setSidebarOpen(false);
  };

  const navigateTo = (id) => { setPage(id); setSidebarOpen(false); };

  const effectiveBrands = simEnabled && simState
    ? BRANDS.map(b => b.id === simState.brandId ? simState.data : b)
    : BRANDS;

  const visibleNav = NAV_ITEMS.filter(item => item.roles.includes(userRole));
  const role = ROLES[userRole];

  const renderPage = () => {
    switch (page) {
      case "overview":    return <OverviewPage effectiveBrands={effectiveBrands} simEnabled={simEnabled} uploads={uploads} onUpload={handleUpload} onDeleteUpload={handleDeleteUpload} />;
      case "portfolio":   return <BrandPortfolioPage selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} effectiveBrands={effectiveBrands} />;
      case "financials":  return <FinancialsPage effectiveBrands={effectiveBrands} simEnabled={simEnabled} />;
      case "bcg":         return <BCGPage effectiveBrands={effectiveBrands} simEnabled={simEnabled} />;
      case "competition": return <CompetitionPage />;
      case "funnel":      return <FunnelPage selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />;
      case "simulation":  return <SimulationStudio selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} simState={simState} setSimState={setSimState} simEnabled={simEnabled} setSimEnabled={setSimEnabled} />;
      case "perception":  return <PerceptionPage />;
      case "country":     return <CountryPage />;
      case "esg":         return <ESGPage />;
      case "persona":     return <PersonaPage />;
      case "ai":          return <AIAnalystPage />;
      default:            return <OverviewPage effectiveBrands={effectiveBrands} simEnabled={simEnabled} />;
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: mobileStyles }} />
      <div style={{ display: "flex", minHeight: "100vh", background: COLORS.bg.base, fontFamily: FONT.sans, color: COLORS.text.primary }}>

        {/* OVERLAY */}
        <div className={`sidebar-overlay${sidebarOpen ? " open" : ""}`} onClick={() => setSidebarOpen(false)} aria-hidden="true" />

        {/* SIDEBAR */}
        <aside className={`sidebar${sidebarOpen ? " open" : ""}`}
          style={{ width: 220, background: COLORS.bg.sidebar, borderRight: `1px solid ${COLORS.border.sidebar}`, display: "flex", flexDirection: "column", flexShrink: 0 }}
          aria-label="Navigation">
          <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${COLORS.border.sidebar}` }}>
            <div style={{ fontSize: 11, color: COLORS.text.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>Unilever</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.text.primary, lineHeight: 1.3 }}>30 Power Brands</div>
            <div style={{ fontSize: 11, color: COLORS.text.muted, marginTop: 2 }}>Strategy Platform v9.1</div>
            <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }} aria-hidden="true">
              {Object.entries(SEGMENTS).map(([seg, c]) => <div key={seg} style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />)}
            </div>
          </div>

          <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }} aria-label="Main">
            {visibleNav.map(item => {
              const active = page === item.id;
              const isSim  = item.id === "simulation";
              return (
                <button key={item.id} onClick={() => navigateTo(item.id)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    width: "100%", padding: "10px 20px",
                    background: active ? (isSim ? "rgba(124,58,237,0.2)" : "rgba(59,130,246,0.15)") : "transparent",
                    border: "none",
                    borderLeft: active ? `3px solid ${isSim ? "#7C3AED" : COLORS.accent.blue}` : "3px solid transparent",
                    color: active ? (isSim ? COLORS.accent.purpleLight : COLORS.accent.blueLight) : COLORS.text.muted,
                    fontSize: 13, fontWeight: active ? 700 : 400,
                    cursor: "pointer", textAlign: "left", transition: "all 0.15s",
                    minHeight: 44,
                  }}>
                  <span style={{ fontSize: 11, opacity: 0.7 }} aria-hidden="true">{item.icon}</span>
                  {item.label}
                  {isSim && simEnabled && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: COLORS.accent.amber }} aria-label="Simulation active" />}
                </button>
              );
            })}
          </nav>

          <div style={{ padding: "14px 20px", borderTop: `1px solid ${COLORS.border.sidebar}` }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: COLORS.text.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Active Role</div>
              <div role="group" aria-label="Select role" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {Object.entries(ROLES).map(([key, r]) => (
                  <button key={key} onClick={() => handleRoleChange(key)} aria-pressed={userRole === key}
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 7, border: `1px solid ${userRole === key ? r.color + "55" : COLORS.border.sidebar}`, background: userRole === key ? r.color + "18" : "transparent", cursor: "pointer", textAlign: "left", minHeight: 36 }}>
                    <span aria-hidden="true" style={{ fontSize: 13 }}>{r.icon}</span>
                    <span style={{ fontSize: 11, color: userRole === key ? r.color : COLORS.text.muted, fontWeight: userRole === key ? 700 : 400 }}>{r.label}</span>
                    {userRole === key && <span style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: r.color }} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 8, padding: "8px 12px", marginBottom: 10 }}>
              <div style={{ fontSize: 10, color: COLORS.text.muted, marginBottom: 2 }}>BUILT BY</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent.blueLight }}>Furkan</div>
              <div style={{ fontSize: 10, color: COLORS.text.muted, marginTop: 1 }}>Brand &amp; AI Strategy</div>
            </div>
            <div style={{ fontSize: 10, color: COLORS.text.veryFaint }}>React · Recharts · IBM Plex</div>
            <div style={{ fontSize: 10, color: COLORS.text.veryFaint, marginTop: 2 }}>Apr 2026 · v9.1</div>
          </div>
        </aside>

        {/* MAIN AREA */}
        <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", minWidth: 0 }}>

          {/* SIM BANNER */}
          {simEnabled && simState && (
            <div role="status" aria-live="polite" style={{ background: "linear-gradient(90deg,rgba(124,58,237,0.2),rgba(29,78,216,0.2))", borderBottom: "1px solid rgba(124,58,237,0.3)", padding: "8px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, color: COLORS.accent.purpleLight, fontWeight: 700 }}>⚡ SIMULATION ACTIVE</span>
                <span style={{ fontSize: 12, color: COLORS.text.secondary }}>{BRANDS.find(b => b.id === simState.brandId)?.name} — all pages reflect simulated scenario</span>
              </div>
              <button onClick={() => { setSimEnabled(false); setSimState(null); }} aria-label="Reset simulation"
                style={{ fontSize: 11, color: COLORS.accent.red, background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)", borderRadius: 6, padding: "4px 12px", cursor: "pointer" }}>
                × Reset to Actuals
              </button>
            </div>
          )}

          {/* TOP BAR */}
          <div style={{ background: "rgba(255,255,255,0.02)", borderBottom: `1px solid ${COLORS.border.subtle}`, padding: "8px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button className="hamburger" onClick={() => setSidebarOpen(v => !v)} aria-label="Open menu" aria-expanded={sidebarOpen}
                style={{ display: "none", alignItems: "center", justifyContent: "center", width: 36, height: 36, background: "rgba(255,255,255,0.06)", border: `1px solid ${COLORS.border.strong}`, borderRadius: 8, cursor: "pointer", color: COLORS.text.primary, fontSize: 16 }}>
                ☰
              </button>
              <span aria-hidden="true" style={{ fontSize: 14 }}>{role.icon}</span>
              <span style={{ fontSize: 12, color: role.color, fontWeight: 700 }}>{role.label} View</span>
              <span style={{ fontSize: 11, color: COLORS.text.faint }}>— {visibleNav.length} modules</span>
            </div>
            <div className="role-banner-actions" style={{ display: "flex", gap: 6 }}>
              {Object.entries(ROLES).map(([key, r]) => (
                <button key={key} onClick={() => handleRoleChange(key)} aria-pressed={userRole === key}
                  style={{ padding: "3px 10px", borderRadius: 5, border: `1px solid ${userRole === key ? r.color + "55" : "rgba(255,255,255,0.08)"}`, background: userRole === key ? r.color + "18" : "transparent", color: userRole === key ? r.color : COLORS.text.faint, fontSize: 11, fontWeight: userRole === key ? 700 : 400, cursor: "pointer" }}>
                  {r.icon} {r.label.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* PAGE */}
          <main className="page-pad" id="main-content" style={{ flex: 1, maxWidth: 1100, margin: "0 auto", padding: "32px 32px", width: "100%" }}>
            {renderPage()}
          </main>

          {/* FOOTER */}
          <footer style={{ borderTop: `1px solid ${COLORS.border.sidebar}`, background: COLORS.bg.base, padding: "16px 20px" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: COLORS.text.veryFaint }}>© 2026 Unilever 30 Power Brands Strategy Platform</span>
                <span style={{ fontSize: 11, color: COLORS.text.veryFaint }}>Data: Model-constructed estimates based on Unilever FY2024 public disclosures</span>
              </div>
              <div className="footer-links" style={{ display: "flex", gap: 12 }}>
                <a href="#" style={{ fontSize: 11, color: COLORS.accent.blue, textDecoration: "none", padding: "4px 12px", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 6 }}>GitHub</a>
                <a href="#" style={{ fontSize: 11, color: COLORS.accent.blue, textDecoration: "none", padding: "4px 12px", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 6 }}>LinkedIn</a>
                <a href="#" style={{ fontSize: 11, color: "#fff", textDecoration: "none", padding: "4px 12px", background: COLORS.accent.blue, borderRadius: 6, fontWeight: 600 }}>Let's Work Together →</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

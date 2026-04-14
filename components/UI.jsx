import { COLORS, FONT, RADIUS } from "../theme.js";

export const StatCard = ({ label, value, sub, color = COLORS.accent.blue }) => (
  <div style={{
    background: COLORS.bg.highlight,
    border: `1px solid ${COLORS.border.default}`,
    borderRadius: RADIUS.lg,
    padding: "18px 22px",
    flex: 1,
    minWidth: 140,
  }}>
    <div style={{ fontSize: 11, color: COLORS.text.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 26, fontWeight: 700, color, fontFamily: FONT.mono }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: COLORS.text.secondary, marginTop: 4 }}>{sub}</div>}
  </div>
);

export const Badge = ({ text, color }) => (
  <span style={{
    background: color + "22",
    color,
    border: `1px solid ${color}44`,
    borderRadius: RADIUS.sm,
    padding: "2px 8px",
    fontSize: 11,
    fontWeight: 600,
    whiteSpace: "nowrap",
  }}>{text}</span>
);

export const SectionTitle = ({ children, sub }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.text.primary, letterSpacing: "-0.02em" }}>{children}</h2>
    {sub && <p style={{ margin: "6px 0 0", color: COLORS.text.muted, fontSize: 13 }}>{sub}</p>}
  </div>
);

export const Card = ({ children, style = {} }) => (
  <div style={{
    background: COLORS.bg.card,
    border: `1px solid ${COLORS.border.default}`,
    borderRadius: RADIUS.xl,
    padding: 20,
    ...style,
  }}>
    {children}
  </div>
);

export const CardLabel = ({ children }) => (
  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text.secondary, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.06em" }}>
    {children}
  </div>
);

export const BrandPill = ({ brand, isSelected, color, onClick }) => (
  <button
    onClick={onClick}
    aria-pressed={isSelected}
    style={{
      background: isSelected ? color : COLORS.bg.cardHover,
      border: `1px solid ${isSelected ? color : COLORS.border.strong}`,
      color: isSelected ? "#fff" : COLORS.text.secondary,
      borderRadius: RADIUS.md,
      padding: "6px 14px",
      fontSize: 12,
      cursor: "pointer",
      fontWeight: isSelected ? 700 : 400,
      transition: "all 0.15s",
    }}
  >
    {brand.name}
  </button>
);

export const ProgressBar = ({ value, color, height = 6 }) => (
  <div style={{ background: COLORS.bg.input, borderRadius: 4, height }}>
    <div style={{ width: `${Math.min(value, 100)}%`, background: color, height: "100%", borderRadius: 4, transition: "width 0.5s ease" }} />
  </div>
);

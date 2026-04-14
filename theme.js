export const COLORS = {
  bg: {
    base: "#0D1117",
    sidebar: "#13161C",
    card: "rgba(255,255,255,0.03)",
    cardHover: "rgba(255,255,255,0.05)",
    input: "rgba(255,255,255,0.06)",
    highlight: "rgba(255,255,255,0.04)",
  },
  border: {
    default: "rgba(255,255,255,0.07)",
    subtle: "rgba(255,255,255,0.05)",
    strong: "rgba(255,255,255,0.1)",
    sidebar: "rgba(255,255,255,0.06)",
  },
  text: {
    primary: "#F9FAFB",
    secondary: "#9CA3AF",
    muted: "#6B7280",
    faint: "#4B5563",
    veryFaint: "#374151",
  },
  accent: {
    blue: "#3B82F6",
    blueLight: "#60A5FA",
    cyan: "#06B6D4",
    green: "#34D399",
    amber: "#FBBF24",
    purple: "#8B5CF6",
    purpleLight: "#A78BFA",
    pink: "#F472B6",
    red: "#F87171",
  },
  segment: {
    "Beauty & Wellbeing": "#3B82F6",
    "Personal Care": "#06B6D4",
    "Home Care": "#10B981",
    "Foods": "#F59E0B",
  },
  bcg: {
    Star: "#FBBF24",
    "Cash Cow": "#34D399",
    "Question Mark": "#818CF8",
    Dog: "#F87171",
  },
};

export const RADIUS = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 14,
};

export const FONT = {
  mono: "'IBM Plex Mono', monospace",
  sans: "'IBM Plex Sans', system-ui, sans-serif",
};

export const card = {
  background: COLORS.bg.card,
  border: `1px solid ${COLORS.border.default}`,
  borderRadius: RADIUS.xl,
  padding: 20,
};

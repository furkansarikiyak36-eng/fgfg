export const SEGMENTS = {
  "Beauty & Wellbeing": "#3B82F6",
  "Personal Care": "#06B6D4",
  "Home Care": "#10B981",
  "Foods": "#F59E0B",
};

export const BCG_COLORS = {
  Star: "#FBBF24",
  "Cash Cow": "#34D399",
  "Question Mark": "#818CF8",
  Dog: "#F87171",
};

export const FINANCIALS = {
  revenue: [
    { year: "2019", total: 51.98, beauty: 10.2, personal: 13.4, home: 11.8, foods: 16.58 },
    { year: "2020", total: 50.71, beauty: 9.8, personal: 13.2, home: 12.4, foods: 15.31 },
    { year: "2021", total: 52.44, beauty: 10.6, personal: 14.1, home: 12.8, foods: 14.94 },
    { year: "2022", total: 60.07, beauty: 12.4, personal: 16.2, home: 15.1, foods: 16.37 },
    { year: "2023", total: 59.60, beauty: 13.2, personal: 17.1, home: 14.8, foods: 14.50 },
    { year: "2024", total: 60.76, beauty: 14.1, personal: 18.2, home: 14.9, foods: 13.56 },
  ],
  margins: [
    { metric: "Gross Margin", value: 42.4 },
    { metric: "EBIT Margin", value: 16.8 },
    { metric: "Net Margin", value: 11.2 },
    { metric: "ROIC", value: 19.4 },
    { metric: "ROE", value: 38.6 },
  ],
  competitors: [
    { name: "Unilever", revenue: 60.8, ebitMargin: 16.8, rndPct: 2.1 },
    { name: "P&G", revenue: 82.0, ebitMargin: 21.4, rndPct: 2.8 },
    { name: "Nestlé", revenue: 94.4, ebitMargin: 17.2, rndPct: 1.9 },
    { name: "L'Oréal", revenue: 41.2, ebitMargin: 19.8, rndPct: 3.4 },
  ],
};

export const COUNTRIES = [
  { name: "USA", flag: "🇺🇸", gdp: 27.4, penetration: 68, premium: 72, digital: 88, sustainability: 79, loyalty: 74, growth: 82, opportunity: "Health & wellness premiumization", threat: "Private label expansion in grocery", culture: "Convenience-first + health-premium split", psychology: "Status signaling through brand heritage" },
  { name: "India", flag: "🇮🇳", gdp: 3.9, penetration: 54, premium: 42, digital: 74, sustainability: 48, loyalty: 78, growth: 91, opportunity: "800M+ aspirational middle class", threat: "Ultra-local competition (Patanjali)", culture: "Family approval and trust are paramount", psychology: "Value-conscious with aspirational brand ladder" },
  { name: "Brazil", flag: "🇧🇷", gdp: 2.1, penetration: 72, premium: 58, digital: 79, sustainability: 56, loyalty: 71, growth: 68, opportunity: "Beauty passion + social media virality", threat: "FX volatility compressing margins", culture: "Beauty rituals are cultural identity", psychology: "Social proof and sensory experience drivers" },
  { name: "Germany", flag: "🇩🇪", gdp: 4.1, penetration: 61, premium: 68, digital: 72, sustainability: 91, loyalty: 82, growth: 45, opportunity: "Sustainability leadership premium", threat: "Regulatory tightening on ingredients", culture: "Sustainability certificates are mandatory", psychology: "Quality trust > brand glamour" },
  { name: "China", flag: "🇨🇳", gdp: 18.6, penetration: 58, premium: 78, digital: 94, sustainability: 62, loyalty: 58, growth: 74, opportunity: "Super-app commerce integration", threat: "Local C-beauty brands at rapid scale", culture: "Social commerce and KOL-driven discovery", psychology: "Luxury aspiration meets digital-native skepticism" },
  { name: "Turkey", flag: "🇹🇷", gdp: 1.1, penetration: 74, premium: 48, digital: 82, sustainability: 44, loyalty: 74, growth: 58, opportunity: "Young demographic + social commerce surge", threat: "Hyperinflation compressing disposable income", culture: "Family and community brand endorsement", psychology: "Heritage trust mixed with novelty seeking" },
  { name: "UK", flag: "🇬🇧", gdp: 3.1, penetration: 82, premium: 74, digital: 88, sustainability: 86, loyalty: 68, growth: 48, opportunity: "Premium sustainability tier in household & personal care", threat: "Cost-of-living crisis driving down-trading to private label", culture: "Dry wit and pragmatism — claims must be proven not asserted", psychology: "Eco-guilt is a genuine purchase driver in ABC1 demographic" },
  { name: "Nigeria", flag: "🇳🇬", gdp: 0.5, penetration: 44, premium: 28, digital: 62, sustainability: 32, loyalty: 66, growth: 94, opportunity: "Africa's largest consumer market entering middle-class growth phase", threat: "FX devaluation and import cost inflation on branded goods", culture: "Community validation and aspirational branding are purchase triggers", psychology: "Brand as social currency — visible consumption signals status" },
  { name: "Indonesia", flag: "🇮🇩", gdp: 1.4, penetration: 66, premium: 44, digital: 78, sustainability: 48, loyalty: 72, growth: 82, opportunity: "270M consumers + halal certification as premium differentiator", threat: "Local Indonesian FMCG brands rising on nationalist sentiment", culture: "Halal trust and family-first values dominate category decisions", psychology: "Community-endorsed brands outperform in trust metrics 3× global avg" },
  { name: "Mexico", flag: "🇲🇽", gdp: 1.3, penetration: 70, premium: 52, digital: 72, sustainability: 46, loyalty: 74, growth: 64, opportunity: "Near-shoring boom driving income growth in northern urban centres", threat: "Regulatory sugar/salt labelling reforms impacting food brands", culture: "Family size packs and ritual occasions anchor brand loyalty", psychology: "Brand nostalgia and family heritage are the strongest loyalty drivers" },
];

export const ESG_DATA = {
  climate: [
    { kpi: "Scope 1+2 Emissions (Mt CO₂)", target: 0, current: 1.2, base: 6.4, unit: "Mt", direction: "lower" },
    { kpi: "Renewable Energy Usage", target: 100, current: 74, base: 38, unit: "%", direction: "higher" },
  ],
  plastic: [
    { kpi: "Virgin Plastic Reduction", target: 50, current: 32, base: 0, unit: "%", direction: "higher" },
    { kpi: "Recycled Content in Packaging", target: 50, current: 28, base: 9, unit: "%", direction: "higher" },
  ],
  social: [
    { kpi: "Gender Pay Equity", target: 100, current: 98.4, base: 94, unit: "%", direction: "higher" },
    { kpi: "Smallholder Farmers Supported", target: 5000000, current: 3800000, base: 1200000, unit: "", direction: "higher" },
  ],
};

export const COMPETITOR_RADAR = [
  { axis: "Market Share", Unilever: 72, PG: 88, Nestle: 71, Henkel: 52 },
  { axis: "Brand Power", Unilever: 85, PG: 82, Nestle: 76, Henkel: 62 },
  { axis: "Innovation", Unilever: 74, PG: 86, Nestle: 78, Henkel: 68 },
  { axis: "Sustainability", Unilever: 91, PG: 74, Nestle: 68, Henkel: 72 },
  { axis: "Digital Maturity", Unilever: 78, PG: 85, Nestle: 72, Henkel: 64 },
  { axis: "Profitability", Unilever: 68, PG: 85, Nestle: 76, Henkel: 71 },
];

export const AI_ALERTS = [
  { level: "Critical", brand: "Lipton", metric: "USG %", value: -0.8, message: "Organic growth turned negative. Cold brew and functional drinks are cannibalizing core tea occasions. Immediate portfolio response needed.", action: "Launch Lipton Iced Tea Sport + Wellness sub-range within 90 days." },
  { level: "Warning", brand: "Lux", metric: "Funnel Conversion", value: "39%", message: "Consideration-to-preference conversion dropped 14 pts vs prior year. Brand aging signal among 18-34 segment detected.", action: "Accelerate Lux Modern Glamour repositioning campaign Q3." },
  { level: "Warning", brand: "TRESemmé", metric: "NPS Score", value: 44, message: "NPS 18 pts below category average. Competitive products from Pantene and Garnier outperforming on perceived innovation.", action: "Launch TRESemmé Studio Exclusives + salon partnership activations." },
  { level: "Opportunity", brand: "Hellmann's", metric: "USG %", value: 8.4, message: "Fastest organic growth in Foods segment. Plant-based mayo trial rates 3× category average. Momentum window open for 12 months.", action: "Accelerate Hellmann's Vegan range into 15 new markets." },
  { level: "Opportunity", brand: "Dove", metric: "Z-Gen Resonance", value: 68, message: "Authentic beauty index highest in category. TikTok engagement rate 2.4× vs benchmark. Viral potential untapped.", action: "Commission 200 micro-creators for Dove Real Beauty Challenge." },
  { level: "Critical", brand: "Omo/Persil", metric: "Private Label Delta", value: "-4.2%", message: "Share gap to private label narrowed by 4.2pts in 6 months across DE, FR, UK. Efficacy differentiation under pressure.", action: "Relaunch Concentrated Omo with carbon-neutral certification as premium anchor." },
];

export const ROLES = {
  cfo:          { label: "CFO / C-Level",     icon: "👔", color: "#FBBF24", defaultPage: "financials" },
  brandManager: { label: "Brand Manager",      icon: "📈", color: "#3B82F6", defaultPage: "portfolio" },
  strategist:   { label: "Strategy Director", icon: "🌍", color: "#34D399", defaultPage: "overview" },
  esg:          { label: "ESG Officer",        icon: "🌱", color: "#10B981", defaultPage: "esg" },
};

export const NAV_ITEMS = [
  { id: "overview",    label: "Overview",          icon: "◈", roles: ["cfo","brandManager","strategist","esg"] },
  { id: "portfolio",   label: "Brand Portfolio",   icon: "◉", roles: ["brandManager","strategist"] },
  { id: "financials",  label: "Financials",        icon: "◆", roles: ["cfo","strategist"] },
  { id: "bcg",         label: "BCG Matrix",        icon: "◎", roles: ["cfo","strategist"] },
  { id: "competition", label: "Competition",       icon: "◇", roles: ["strategist","cfo"] },
  { id: "funnel",      label: "Brand Funnel",      icon: "▽", roles: ["brandManager","strategist"] },
  { id: "simulation",  label: "Simulation Studio", icon: "⚡", roles: ["brandManager","cfo","strategist"] },
  { id: "perception",  label: "Perception Map",    icon: "⊙", roles: ["brandManager","strategist"] },
  { id: "country",     label: "Country Analytics", icon: "⊞", roles: ["strategist","esg"] },
  { id: "esg",         label: "ESG",               icon: "◈", roles: ["esg","cfo","strategist"] },
  { id: "persona",     label: "Persona Atlas",     icon: "◉", roles: ["brandManager","strategist"] },
  { id: "ai",          label: "AI Analyst",        icon: "⊛", roles: ["cfo","brandManager","strategist","esg"] },
];

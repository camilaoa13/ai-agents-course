// ── AURA DESIGN TOKENS & SHARED DATA ─────────────────────────────────

export type Mode = "precision" | "mood" | "value";

export const MODES: Mode[] = ["precision", "mood", "value"];

export const MODE_CONFIG = {
  precision: {
    label:    "Precision & Control",
    headline: "Engineered for serious extraction.",
    subhead:  "Every variable accounted for — pressure, temperature, flow. Built for those who know the difference.",
    cta:      "Add to setup",
    accent:   "bg-ink text-white hover:bg-ink-secondary",
    accentHex:"#0C0B0A",
    nav:      "Precision",
  },
  mood: {
    label:    "Aesthetics & Ritual",
    headline: "Your morning, elevated.",
    subhead:  "Beautiful enough to leave out. Simple enough to love every day. Four finishes, one ritual.",
    cta:      "Make it yours",
    accent:   "bg-gold text-white hover:bg-gold-light",
    accentHex:"#9A6A38",
    nav:      "Ritual",
  },
  value: {
    label:    "Long-term Value",
    headline: "The last coffee purchase you'll need.",
    subhead:  "At $499 upfront, Aura pays for itself in under 2 months. Here's the math — no fluff.",
    cta:      "Start saving",
    accent:   "bg-sage text-white hover:bg-sage-light",
    accentHex:"#4A7055",
    nav:      "Value",
  },
} as const;

export const COLORS = [
  { id: "black", label: "Matte Black",   hex: "#1C1C1C",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80&auto=format&fit=crop" },
  { id: "white", label: "Warm White",    hex: "#EDE8E1",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80&auto=format&fit=crop" },
  { id: "steel", label: "Brushed Steel", hex: "#9EA3A8",
    img: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=400&q=80&auto=format&fit=crop" },
  { id: "sage",  label: "Sage",          hex: "#7A9E7E",
    img: "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=400&q=80&auto=format&fit=crop" },
];

export const INCLUDES = [
  "Portafilter + 3 filter baskets",
  "Milk frother wand",
  "Stainless tamper & scoop",
  "Charcoal water filter",
  "2-year full warranty",
];

export const SPECS = [
  { key: "Heat-up time",   value: "25 seconds",       note: "Faster than pod machines",       icon: "clock"    },
  { key: "Temperature",    value: "±1°C PID",          note: "Precision thermoblock",          icon: "thermo"   },
  { key: "Pump pressure",  value: "15 bar",            note: "Professional extraction",        icon: "gauge"    },
  { key: "Build material", value: "Die-cast aluminum", note: "Stainless steel accents",        icon: "box"      },
  { key: "Water tank",     value: "1.8L",              note: "Removable, top-fill",            icon: "droplet"  },
  { key: "Footprint",      value: "14 × 32 cm",        note: "Compact countertop",             icon: "grid"     },
];

export const REVIEWS = {
  precision: [
    { name:"Marco R.",  role:"Home barista, 3 yrs", stars:5, date:"March 2025",    title:"Shot quality is genuinely remarkable",    body:"PID makes a real difference — consistency shot-to-shot is better than cafés near me." },
    { name:"Daniel K.", role:"Ex-barista",           stars:5, date:"Feb 2025",      title:"Replaced my $900 machine",               body:"Extraction is cleaner, temperature recovery faster, footprint half the size." },
    { name:"Priya S.",  role:"Competition barista",  stars:5, date:"Jan 2025",      title:"Temperature stability is exceptional",    body:"Shot-to-shot variance under 0.8°C. Better than most commercial machines." },
    { name:"Tom W.",    role:"Verified buyer",        stars:4, date:"Dec 2024",      title:"Great machine, pair with a good grinder", body:"A quality burr grinder is essential to get the most out of this." },
  ],
  mood: [
    { name:"Sofía M.",  role:"Verified buyer", stars:5, date:"Apr 2025", title:"Sits on my counter like a sculpture",    body:"It transformed my whole kitchen corner. Coffee feels like a treat every morning." },
    { name:"Camille D.",role:"Verified buyer", stars:5, date:"Mar 2025", title:"Everyone asks about it",                 body:"Looks as good as it tastes. Everyone who visits asks about it." },
    { name:"Mei L.",    role:"Verified buyer", stars:5, date:"Jan 2025", title:"My morning ritual transformed",           body:"I actually look forward to making coffee now. Favourite 5 minutes of the day." },
    { name:"Ana R.",    role:"Verified buyer", stars:5, date:"Dec 2024", title:"Gifted this, now I want one",             body:"Bought for my sister in steel. I caved and ordered sage for myself." },
  ],
  value: [
    { name:"James T.",  role:"14 months owned", stars:5, date:"Apr 2025", title:"Paid for itself in 63 days",           body:"I was spending $8 a day at the café. Now I make better coffee at home." },
    { name:"Rachel M.", role:"Verified buyer",  stars:5, date:"Mar 2025", title:"Best financial decision in my kitchen",body:"$499 ÷ my $5 daily latte = 100 days. It broke even faster with two of us." },
    { name:"Ben A.",    role:"8 months owned",  stars:5, date:"Feb 2025", title:"The warranty made the decision",       body:"I've had cheaper machines break outside 90 days. Aura's been flawless." },
    { name:"Chris L.",  role:"Verified buyer",  stars:5, date:"Jan 2025", title:"Saved over $1,200 in year one",        body:"Home coffee: $22/month. Cafés: $160/month. Net year-1 savings: $1,254." },
  ],
};

export const PRICE = 499;

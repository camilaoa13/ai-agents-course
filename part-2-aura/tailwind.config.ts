import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── AURA DESIGN TOKENS ──────────────────────────
      colors: {
        ink: {
          DEFAULT: "#0C0B0A",
          secondary: "#3A322A",
          tertiary: "#8C8078",
        },
        gold: {
          DEFAULT: "#9A6A38",
          light: "#C49A6C",
        },
        sage: {
          DEFAULT: "#4A7055",
          light: "#7BA888",
        },
        cream: {
          DEFAULT: "#F8F6F3",
          mid: "#EFECE6",
          dark: "#E5E1DA",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "Trebuchet MS", "sans-serif"],
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
      },
      fontSize: {
        "2xs": ["0.67rem", { lineHeight: "1rem", letterSpacing: "0.16em" }],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        content: "1200px",
      },
      spacing: {
        "nav": "60px",
        "cart": "360px",
      },
      boxShadow: {
        card: "0 4px 20px rgba(10,9,8,0.06)",
        cart: "0 8px 40px rgba(10,9,8,0.10)",
        btn: "0 8px 28px rgba(10,9,8,0.18)",
      },
      // ── KEYFRAMES ────────────────────────────────────
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up":   "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-up-1": "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) 0.05s forwards",
        "fade-up-2": "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) 0.14s forwards",
        "fade-up-3": "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) 0.26s forwards",
        "fade-up-4": "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) 0.40s forwards",
        "fade-up-5": "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) 0.55s forwards",
        "fade-in":   "fadeIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;

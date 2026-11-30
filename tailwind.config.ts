import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        surface: "var(--surface)",
        primary: {
          DEFAULT: "var(--primary)",
          2: "var(--primary-2)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          2: "var(--accent-2)",
        },
        text: "var(--text)",
        muted: "var(--muted)",
        border: "var(--border)",
        "on-brand": "var(--on-brand)",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
        card: "var(--shadow-card)",
      },
      backgroundImage: {
        "grad-brand": "var(--grad-brand)",
        "grad-glow": "var(--grad-glow)",
        "grad-mesh": "var(--grad-mesh)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        orbit: "orbit 30s linear infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-rtl": "marquee-rtl 40s linear infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-33.333%, 0, 0)" },
        },
        "marquee-rtl": {
          from: { transform: "translate3d(-33.333%, 0, 0)" },
          to: { transform: "translate3d(0, 0, 0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

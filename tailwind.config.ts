import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0d0d0f",
          secondary: "#111115",
          tertiary: "#16161c",
          card: "#1a1a24",
        },
        accent: {
          purple: "#646cff",
          "purple-light": "#818cf8",
          "purple-dark": "#4f46e5",
          indigo: "#6366f1",
        },
        tier: {
          fact: "#4ade80",
          measured: "#34d399",
          contested: "#fb923c",
          opinion: "#facc15",
          unsupported: "#f87171",
        },
        glass: {
          border: "rgba(255,255,255,0.08)",
          "border-hover": "rgba(100,108,255,0.4)",
          bg: "rgba(255,255,255,0.03)",
          "bg-hover": "rgba(100,108,255,0.06)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(100,108,255,0.3), transparent)",
        "card-glow": "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(100,108,255,0.15), transparent)",
      },
      animation: {
        "gradient-x": "gradient-x 4s ease infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "fade-in": "fade-in 0.6s ease forwards",
        "fade-up": "fade-up 0.6s ease forwards",
        "slide-in-left": "slide-in-left 0.3s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "status-cycle": "status-cycle 0.4s ease forwards",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "bar-fill": "bar-fill 1s ease forwards",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        "gradient-shift": {
          "0%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
          "100%": { "background-position": "0% 50%" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { "background-position": "-200% 0" },
          "100%": { "background-position": "200% 0" },
        },
        "status-cycle": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "glow-pulse": {
          "0%, 100%": { "box-shadow": "0 0 20px rgba(100,108,255,0.3)" },
          "50%": { "box-shadow": "0 0 40px rgba(100,108,255,0.6)" },
        },
        "bar-fill": {
          from: { width: "0%" },
          to: { width: "var(--bar-width)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glass: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-hover": "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
        "accent-glow": "0 0 30px rgba(100,108,255,0.25)",
        "accent-glow-lg": "0 0 60px rgba(100,108,255,0.35)",
        "tier-fact": "0 0 20px rgba(74,222,128,0.2)",
        "tier-opinion": "0 0 20px rgba(250,204,21,0.2)",
        "tier-unsupported": "0 0 20px rgba(248,113,113,0.2)",
      },
    },
  },
  plugins: [],
};

export default config;

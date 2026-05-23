import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F172A",
          foreground: "#F8FAFC",
        },
        secondary: {
          DEFAULT: "#475569",
          foreground: "#F8FAFC",
        },
        accent: {
          DEFAULT: "#EA580C",
          hover: "#C2410C",
          foreground: "#FFFFFF",
          muted: "#FFF7ED",
        },
        steel: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
        background: "#F1F5F9",
        surface: "#FFFFFF",
        border: "#CBD5E1",
        muted: "#64748B",
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display": ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "heading-lg": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        "heading": ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        industrial: "2px",
        "industrial-lg": "4px",
      },
      boxShadow: {
        industrial:
          "0 1px 0 0 rgba(15, 23, 42, 0.06), 0 4px 16px rgba(15, 23, 42, 0.06)",
        "industrial-lg":
          "0 1px 0 0 rgba(15, 23, 42, 0.08), 0 12px 40px rgba(15, 23, 42, 0.1)",
        "industrial-inset": "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
      },
      backgroundImage: {
        "grid-industrial":
          "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
        "grid-industrial-dark":
          "linear-gradient(to right, rgba(248, 250, 252, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(248, 250, 252, 0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-industrial": "48px 48px",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;

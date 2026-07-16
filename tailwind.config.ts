import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0E14",
          soft: "#0D131B",
          surface: "#10161F",
          card: "#141B26",
          border: "#212A38",
          borderSoft: "#1A222E",
        },
        text: {
          DEFAULT: "#E7EDF4",
          muted: "#8A94A6",
          faint: "#5B6472",
        },
        accent: {
          DEFAULT: "#7C9CFF",
          soft: "#9AB2FF",
          dim: "#4C5FA8",
        },
        amber: {
          DEFAULT: "#F2B75E",
        },
        mint: {
          DEFAULT: "#6EE7B7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(124,156,255,0.06), transparent 60%)",
      },
      animation: {
        caret: "caret 1s steps(1) infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        caret: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

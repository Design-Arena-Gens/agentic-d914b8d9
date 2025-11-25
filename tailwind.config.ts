import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          50: "#f7f5ff",
          100: "#ede6ff",
          200: "#d8cfff",
          300: "#b4a0ff",
          400: "#8d6bff",
          500: "#6f3fff",
          600: "#5527e6",
          700: "#441fba",
          800: "#371a96",
          900: "#2c167a"
        },
        aurora: {
          100: "#e0fff8",
          200: "#b3ffe9",
          300: "#80ffd7",
          400: "#4dffc4",
          500: "#1affb2",
          600: "#00d18f",
          700: "#00a26f",
          800: "#00754f",
          900: "#004a31"
        }
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 60%), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(180deg, rgba(255,255,255,0.05) 1px, transparent 1px)"
      },
      animation: {
        "float-slow": "float 12s ease-in-out infinite",
        "float-fast": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -8px, 0)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};

export default config;

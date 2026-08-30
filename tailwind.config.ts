import type { Config } from "tailwindcss";

/**
 * Design tokens — fonte única de verdade da identidade SeguidoresRapidosX.
 * Cores expostas como variáveis CSS (definidas em app/globals.css) para
 * permitir temas/ajustes num só lugar.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        line: "var(--line)",
        ink: {
          DEFAULT: "var(--ink-900)",
          900: "var(--ink-900)",
          600: "var(--ink-600)",
          400: "var(--ink-400)",
        },
        navy: {
          950: "var(--navy-950)",
          900: "var(--navy-900)",
          800: "var(--navy-800)",
          700: "var(--navy-700)",
        },
        cobalt: {
          50: "var(--cobalt-50)",
          100: "var(--cobalt-100)",
          500: "var(--cobalt-500)",
          600: "var(--cobalt-600)",
          700: "var(--cobalt-700)",
        },
        emerald: {
          50: "var(--emerald-50)",
          500: "var(--emerald-500)",
          600: "var(--emerald-600)",
          700: "var(--emerald-700)",
        },
        coral: {
          50: "var(--coral-50)",
          500: "var(--coral-500)",
          600: "var(--coral-600)",
        },
        tangerine: {
          50: "var(--tangerine-50)",
          100: "var(--tangerine-100)",
          500: "var(--tangerine-500)",
          600: "var(--tangerine-600)",
        },
        sun: {
          50: "var(--sun-50)",
          100: "var(--sun-100)",
          400: "var(--sun-400)",
          500: "var(--sun-500)",
        },
        grass: {
          50: "var(--grass-50)",
          100: "var(--grass-100)",
          500: "var(--grass-500)",
          600: "var(--grass-600)",
        },
        amber: {
          50: "var(--amber-50)",
          600: "var(--amber-600)",
          700: "var(--amber-700)",
        },
        rose: {
          50: "var(--rose-50)",
          500: "var(--rose-500)",
          600: "var(--rose-600)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 5vw, 4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 4vw, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "28px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(15 17 22 / 0.04)",
        card: "0 1px 3px 0 rgb(15 17 22 / 0.06), 0 1px 2px -1px rgb(15 17 22 / 0.05)",
        pop: "0 12px 32px -12px rgb(15 17 22 / 0.18), 0 4px 12px -6px rgb(15 17 22 / 0.10)",
        focus: "0 0 0 3px var(--cobalt-100)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;

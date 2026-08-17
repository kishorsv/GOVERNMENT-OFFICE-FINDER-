import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep navy — primary ink
        navy: {
          50: "#F3F6FB",
          100: "#E3EAF4",
          200: "#C3D2E6",
          300: "#94ACCB",
          400: "#5F7DA6",
          500: "#3C5A84",
          600: "#1D3F7A",
          700: "#16305E",
          800: "#0F2146",
          900: "#0A1630",
          950: "#060D1F"
        },
        // Government blue — primary action
        primary: {
          50: "#EEF4FF",
          100: "#DCE7FE",
          200: "#B9CFFC",
          300: "#8FB1F9",
          400: "#5F8EF4",
          500: "#3B6DEC",
          600: "#2451DC",
          700: "#1D40B8",
          800: "#1B3792",
          900: "#17306F",
          950: "#0F1F45"
        },
        // Verified / trust green
        mint: {
          50: "#EFFAF5",
          100: "#D8F1E5",
          200: "#B0E3CB",
          300: "#7CCDAB",
          400: "#3FB485",
          500: "#17A06E",
          600: "#0B8A5F",
          700: "#0A6E4E",
          800: "#0B5740",
          900: "#0A4735"
        },
        // Subtle saffron tricolor accent
        saffron: {
          100: "#FDEAD9",
          200: "#FBD3AE",
          300: "#F7B377",
          400: "#F28D42",
          500: "#ED711F",
          600: "#D95A13"
        },
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          500: "#F59E0B",
          600: "#D97706"
        },
        surface: "#F7F9FC"
      },
      fontFamily: {
        display: ["var(--font-manrope)", "Inter", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"]
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 22, 48, 0.05), 0 8px 24px -12px rgba(10, 22, 48, 0.12)",
        "card-hover": "0 2px 4px rgba(10, 22, 48, 0.06), 0 20px 40px -16px rgba(10, 22, 48, 0.22)",
        modal: "0 10px 40px -10px rgba(6, 13, 31, 0.35)",
        glow: "0 0 0 4px rgba(59, 109, 236, 0.15)",
        "glow-mint": "0 0 0 4px rgba(23, 160, 110, 0.15)"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        "blur-in": {
          "0%": { opacity: "0", filter: "blur(8px)", transform: "translateY(8px)" },
          "100%": { opacity: "1", filter: "blur(0)", transform: "translateY(0)" }
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        drift: {
          "0%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(24px, -16px)" },
          "100%": { transform: "translate(0, 0)" }
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" }
        },
        "marker-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.5s ease both",
        "blur-in": "blur-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "scale-in": "scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.16, 1, 0.3, 1) infinite",
        float: "float 5s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        "gradient-shift": "gradient-shift 12s ease infinite",
        "typing-dot": "typing-dot 1.2s ease-in-out infinite",
        "marker-bounce": "marker-bounce 1.6s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "spin-slow": "spin-slow 14s linear infinite"
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)"
      }
    }
  },
  plugins: []
};

export default config;

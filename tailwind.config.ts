import type { Config } from "tailwindcss";

const c = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: c("background"),
        foreground: c("foreground"),
        muted: { DEFAULT: c("muted"), foreground: c("muted-foreground") },
        border: c("border"),
        primary: { DEFAULT: c("primary"), foreground: c("primary-foreground") },
        gold: { DEFAULT: c("gold"), deep: c("gold-deep"), light: c("gold-light") },
      },
      fontFamily: { sans: ["var(--font-jost)", "sans-serif"] },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        streak: { from: { strokeDashoffset: "4" }, to: { strokeDashoffset: "-10" } },
        tap: { "0%, 100%": { transform: "translate(0, 0)", opacity: "1" }, "50%": { transform: "translate(3px, -3px)", opacity: "0.35" } },
      },
      animation: { shimmer: "shimmer 1.8s infinite", tap: "tap 0.8s ease-in-out infinite", streak: "streak 0.8s ease-out infinite" },
    },
  },
} satisfies Config;

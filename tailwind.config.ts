import type { Config } from "tailwindcss";

// James's Plumbing palette — Forest Green + Fresh Green + Vibrant Orange (see DESIGN-HANDOFF).
// Token NAMES are unchanged from the original build so every component keeps working.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#14532D", // Forest Green — primary brand (headings, nav, footer, dark sections)
        dark: "#0F3F22", // deeper forest for footer
        black: "#0C3820", // hero/overlay forest (never pure black)
        fresh: "#16A34A", // Fresh Green — icons, highlights, secondary buttons, borders
        brand: "#15803D", // Fresh Green darkened for TEXT links (AA contrast on white)
        accent: "#F97316", // Vibrant Orange — CTAs and conversion highlights
        copper: "#15803D", // kicker/eyebrow text on white
        surface: "#F0FDF4", // Soft Mint
        ink: "#1F2937", // Charcoal body text
        muted: "#4B5563",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
};

export default config;

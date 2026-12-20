/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — no black
        ivory: "#F8F4EA",
        paper: "#FFFDF8",
        beige: "#E9DFD0",
        burgundy: "#702D40",
        brand: "#702D40",
        "brand-dark": "#5C2435",
        champagne: "#D6B878",
        brown: "#765B49",
        cocoa: "#4A3035",
        // Semantic tokens
        background: "var(--color-background)",
        "background-alternate": "var(--color-background-alternate)",
        surface: "var(--color-surface)",
        "text-primary": "var(--color-text-primary)",
        "text-brand": "var(--color-text-brand)",
        "text-secondary": "var(--color-text-secondary)",
        "text-on-brand": "var(--color-text-on-brand)",
        "text-on-accent": "var(--color-text-on-accent)",
        "border-subtle": "var(--color-border-subtle)",
        "border-control": "var(--color-border-control)",
        "focus-ring-light-bg": "var(--color-focus-ring-light-bg)",
        "focus-ring-brand-bg": "var(--color-focus-ring-brand-bg)",
        // Status
        success: "#4F674E",
        error: "#9A3B36",
        warning: "#8A5A44",
        info: "#702D40",
      },
      fontFamily: {
        // Display / headings — Playfair in English, Noto Serif Devanagari in Hindi
        display: ["var(--font-display)", "var(--font-playfair)", "Georgia", "serif"],
        serif: ["var(--font-display)", "var(--font-playfair)", "Georgia", "serif"],
        // UI / body — DM Sans in English, Noto Sans Devanagari in Hindi
        sans: ["var(--font-sans)", "var(--font-dm-sans)", "system-ui", "sans-serif"],
        "display-hi": ["var(--font-noto-serif-devanagari)", "Georgia", "serif"],
        "sans-hi": ["var(--font-noto-sans-devanagari)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["var(--text-display-xl)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["var(--text-display-lg)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "heading-1": ["var(--text-heading-1)", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
        "heading-2": ["var(--text-heading-2)", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
        "heading-3": ["var(--text-heading-3)", { lineHeight: "1.3" }],
        "body-lg": ["var(--text-body-lg)", { lineHeight: "1.65" }],
        body: ["var(--text-body)", { lineHeight: "1.65" }],
        "body-sm": ["var(--text-body-sm)", { lineHeight: "1.6" }],
        label: ["var(--text-label)", { lineHeight: "1.4" }],
        price: ["var(--text-price)", { lineHeight: "1.3" }],
      },
      letterSpacing: {
        luxe: "0.22em",
        wide2: "0.14em",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "14px",
        xl: "22px",
      },
      boxShadow: {
        "warm-1": "var(--shadow-1)",
        "warm-2": "var(--shadow-2)",
        "warm-3": "var(--shadow-3)",
        soft: "0 24px 60px -28px rgba(74, 48, 53, 0.35)",
        brand: "0 24px 50px -24px rgba(112, 45, 64, 0.55)",
      },
      animation: {
        "fade-in": "fadeIn 250ms ease-out forwards",
        "slide-up": "slideUp 400ms ease-out forwards",
        "marquee": "marquee 32s linear infinite",
        "float": "float 7s ease-in-out infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};

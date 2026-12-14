/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    screens: {
      sm: "560px",
      md: "768px",
      lg: "1024px",
      nav: "1100px", // the navbar collapses into the mobile menu below this width
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        ink: "#071029",
        ink2: "#0B1838",
        navy: "#08306D",
        royal: "#2F36A9",
        "royal-lit": "#8C93FF",
        signal: "#01A003",
        "signal-lit": "#3EE05E",
        paper: "#F1F3F9",
        steel: "#56617E",
        "line-d": "rgba(160,180,255,.14)",
        "line-l": "rgba(8,48,109,.12)",
      },
      fontFamily: {
        display: ['"Archivo Variable"', '"Arial Narrow"', "system-ui", "sans-serif"],
        body: ['"Instrument Sans Variable"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: { site: "1360px" },
      transitionTimingFunction: {
        out: "cubic-bezier(.2,.7,.1,1)",
        "in-out-strong": "cubic-bezier(.76,0,.24,1)",
      },
      keyframes: {
        slide: { to: { transform: "translateX(-50%)" } },
        ping2: {
          "0%": { boxShadow: "0 0 0 0 rgba(1,160,3,.6)" },
          "70%": { boxShadow: "0 0 0 8px rgba(1,160,3,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(1,160,3,0)" },
        },
        blink: { "50%": { opacity: ".25" } },
        drip: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        pulse2: { "0%": { transform: "scale(.6)", opacity: "1" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
        spin2: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        slide: "slide 48s linear infinite",
        ping2: "ping2 2s infinite",
        blink: "blink 1.4s infinite",
        drip: "drip 1.8s cubic-bezier(.76,0,.24,1) infinite",
        pulse2: "pulse2 2.4s cubic-bezier(.2,.7,.1,1) infinite",
        spin2: "spin2 2.4s linear infinite",
      },
    },
  },
  plugins: [
    // Archivo is a width-variable font: stretch-[112] etc.
    plugin(({ matchUtilities }) => {
      matchUtilities({ stretch: (v) => ({ fontStretch: `${v}%` }) }, { values: { 104: 104, 106: 106, 108: 108, 110: 110, 112: 112, 115: 115, 118: 118, 120: 120, 122: 122, 125: 125 } });
    }),
  ],
};

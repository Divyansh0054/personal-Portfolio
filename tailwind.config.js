/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0B",
        carbon: "#131316",
        ash: "#1E1E22",
        steel: "#2A2A30",
        signal: "#FF7733",
        ember: "#FFA366",
        fog: "#A1A1AA",
        paper: "#F5F5F4",
        // light mode
        cloud: "#FAFAF8",
        mist: "#F0F0EE",
        graphite: "#18181B",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(1deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
        glowPulse: {
          "0%, 100%": { opacity: 0.5, transform: "scale(1)" },
          "50%": { opacity: 0.9, transform: "scale(1.05)" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(var(--r)) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(var(--r)) rotate(-360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        gridMove: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "60px 60px" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        glowPulse: "glowPulse 4s ease-in-out infinite",
        orbit: "orbit 20s linear infinite",
        marquee: "marquee 30s linear infinite",
        gridMove: "gridMove 6s linear infinite",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pitch: "#0b1220",
        gold: "#f5b301",
      },
      boxShadow: {
        elegant: "0 10px 30px -10px rgba(0,0,0,0.4)",
        glow: "0 0 30px rgba(245,179,1,0.35)",
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(135deg,#0ea5e9,#22c55e)",
        "card-gradient": "linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))",
      },
      keyframes: {
        ball: { "0%": { transform: "scale(0.6)", opacity: 0 }, "100%": { transform: "scale(1)", opacity: 1 } },
      },
      animation: { ball: "ball 0.3s ease-out" },
    },
  },
  plugins: [],
};

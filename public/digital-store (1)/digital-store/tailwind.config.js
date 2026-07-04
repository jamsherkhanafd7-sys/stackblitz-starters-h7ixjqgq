/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12181B", // near-black navy, the "gallery at night" backdrop
          light: "#1B2327",
          soft: "#263136",
        },
        paper: {
          DEFAULT: "#F3EFE6", // warm gallery-card paper
          dim: "#E7E1D3",
        },
        gold: {
          DEFAULT: "#C9A227", // museum-label gold, used only for accents/CTAs
          soft: "#E4C766",
        },
        clay: "#8A6E4B",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-plex)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        label: "0.14em",
      },
      boxShadow: {
        plate: "0 1px 0 rgba(243,239,230,0.06), 0 12px 30px -12px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};

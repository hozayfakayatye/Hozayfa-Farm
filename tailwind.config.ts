import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12201a",
        ink2: "#1b2e25",
        cream: "#f6ecd6",
        sand: "#e8d6ae",
        gold: "#e9a23b",
        leaf: "#6a9a3f",
        soil: "#5b3a24",
        clay: "#c8693a",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

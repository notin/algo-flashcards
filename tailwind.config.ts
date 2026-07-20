import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0b0f",
        surface: "#13151c",
        "surface-hover": "#1b1e27",
        border: "#252834",
        accent: "#7c5cff",
        "accent-hover": "#6a4af0",
        positive: "#16c784",
        negative: "#ea3943",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

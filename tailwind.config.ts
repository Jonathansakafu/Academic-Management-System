import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          light: "#283B63",
          dark: "#111C33",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E0BE55",
        },
        cream: "#F7F3E9",
        ink: "#2B2F38",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ledger-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(27,42,74,0.06) 28px)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6EE",
        ink: "#2B2118",
        coral: {
          DEFAULT: "#FF6B5B",
          dark: "#E8503F",
        },
        mint: {
          DEFAULT: "#3CC9A7",
          dark: "#2BA98A",
        },
        candy: {
          DEFAULT: "#FFC857",
          dark: "#F0AE2E",
        },
        sky: "#6FB7E8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(43, 33, 24, 0.18)",
        card: "0 2px 0 0 #2B2118",
      },
      borderRadius: {
        chunk: "1.4rem",
      },
    },
  },
  plugins: [],
};

export default config;

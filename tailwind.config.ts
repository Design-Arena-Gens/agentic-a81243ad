import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d8eefe",
          200: "#b6dffe",
          300: "#85c9fd",
          400: "#56acf8",
          500: "#2a8bea",
          600: "#176dc9",
          700: "#1355a1",
          800: "#144783",
          900: "#163c6c",
          950: "#0d2544"
        },
        accent: {
          100: "#e8fff6",
          200: "#bfffe3",
          300: "#8fffd0",
          400: "#48f7b0",
          500: "#15d790",
          600: "#0da077",
          700: "#0c7d60",
          800: "#0d624e",
          900: "#0b4f42"
        }
      },
      boxShadow: {
        glow: "0 20px 45px -20px rgba(33, 150, 243, 0.45)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#0f766e",
          foreground: "#ffffff"
        },
        accent: {
          DEFAULT: "#0891b2",
          foreground: "#ffffff"
        }
      }
    }
  },
  plugins: []
};

export default config;

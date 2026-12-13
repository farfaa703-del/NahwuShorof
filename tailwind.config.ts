import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F3A",
        forest: "#0D9488",
        moss: "#DDF3EF",
        cream: "#FDFBF7",
        sand: "#F4EBDD",
        gold: "#F59E0B",
        teal: "#0D9488",
        royal: "#2563EB",
        amber: "#F59E0B",
        navy: "#0B1F3A"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        arabic: ["Amiri", "Noto Naskh Arabic", "serif"]
      },
      boxShadow: {
        soft: "0 12px 40px rgba(11, 31, 58, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F5F7F8",
        primaryNavy: "#102A43",
        deepNavy: "#081C2C",
        ocean: "#1677A6",
        normal: "#16856B",
        warning: "#D98B17",
        danger: "#C83D3D",
        mutedText: "#667785",
        borderLine: "#DDE4E8",
      },
      borderRadius: {
        xl: "0.5rem",
        "2xl": "0.625rem",
      },
      boxShadow: {
        control: "0 16px 48px rgba(8, 28, 44, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;

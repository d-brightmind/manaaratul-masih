import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Noto Sans Arabic", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#17201b",
        palm: "#1f6f55",
        saffron: "#c98b2b",
        mist: "#eef5f1",
        night: "#101815"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 32, 27, 0.10)"
      }
    }
  },
  plugins: []
} satisfies Config;

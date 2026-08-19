import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:        "#1e2e4f",
        "navy-deep": "#141d30",
        silver:      "#dcdcda",
        "silver-d":  "#b8b8b5",
        cream:       "#f7f6f2",
        ink:         "#1a1a1a",
        muted:       "#7a7a78",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        body:    ['"Outfit"', "sans-serif"],
      },
      keyframes: {
        "scroll-down": {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "scroll-down": "scroll-down 1.4s ease infinite",
        "marquee":     "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
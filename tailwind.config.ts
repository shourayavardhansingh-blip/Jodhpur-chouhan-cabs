import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#102747",
          light: "#1B3A63",
          dark: "#0A1A30",
          soft: "#1E3F6B",
        },
        gold: {
          DEFAULT: "#C69A45",
          light: "#DFB86B",
          dark: "#9B752C",
          muted: "#B58D3D",
        },
        sand: {
          DEFAULT: "#E8D6B5",
          light: "#F3E8D3",
          dark: "#D4BC90",
        },
        ivory: {
          DEFAULT: "#FAF8F2",
          light: "#FDFCF9",
          dark: "#F0ECE0",
        },
        charcoal: {
          DEFAULT: "#20252B",
          light: "#3D454F",
          muted: "#5A636E",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        nav: ["'Manrope'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        royal: "0 10px 30px -10px rgba(16, 39, 71, 0.14), 0 4px 12px -4px rgba(16, 39, 71, 0.06)",
        "royal-lg": "0 20px 50px -12px rgba(16, 39, 71, 0.22), 0 8px 20px -6px rgba(16, 39, 71, 0.1)",
        gold: "0 8px 24px -6px rgba(198, 154, 69, 0.35)",
      },
      backgroundImage: {
        "jali-pattern":
          "radial-gradient(circle at 1px 1px, rgba(198, 154, 69, 0.14) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;

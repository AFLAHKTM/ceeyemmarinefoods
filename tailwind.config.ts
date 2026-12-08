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
        bucks: {
          dark: "#09090B",
          card: "#131418",
          cardlight: "#FAF7F0",
          cream: "#F4EFE6",
          light: "#FAF8F3",
          orange: "#D4A853",
          border: "rgba(244, 239, 230, 0.15)",
          borderDark: "rgba(9, 9, 11, 0.15)",
        },
        ocean: {
          950: "#09090B",
          900: "#111215",
          850: "#18191E",
          800: "#22232A",
          700: "#32343D",
          600: "#525563",
          500: "#787B8A",
          400: "#A1A3AF",
          300: "#C9C6BE",
          200: "#E4DFD5",
          100: "#F4EFE6",
          50: "#FAF8F3",
        },
        marine: {
          950: "#09090B",
          900: "#131418",
          800: "#1D1E24",
          700: "#2E3038",
          600: "#4A4C57",
          500: "#D4A853",
          400: "#E2B866",
          300: "#F4EFE6",
          200: "#F7F3EB",
          100: "#FAF8F3",
          50: "#FFFFFF",
        },
        seafoam: {
          500: "#10b981",
          400: "#34d399",
          300: "#6ee7b7",
          200: "#a7f3d0",
          100: "#d1fae5",
          50: "#ecfdf5",
        },
        coral: {
          600: "#B88934",
          500: "#D4A853",
          400: "#E2B866",
          300: "#ECCB82",
          200: "#F5E2B3",
          100: "#FAF1D8",
          50: "#FDF9EE",
        },
        sand: {
          900: "#09090B",
          800: "#18191E",
          700: "#2E3038",
          600: "#6E6A61",
          500: "#C9C1B2",
          200: "#E4DFD5",
          100: "#F4EFE6",
          50: "#FAF8F3",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        heading: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-reverse": "marquee-reverse 32s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      backgroundImage: {
        "ocean-gradient": "linear-gradient(135deg, #020f1c 0%, #061b31 50%, #083344 100%)",
        "ocean-glow": "radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.15) 0%, transparent 70%)",
        "marine-shimmer": "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
      },
    },
  },
  plugins: [],
};
export default config;

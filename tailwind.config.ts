import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0d0b10",
        crimson: {
          50: "#fdf0f1",
          100: "#fbdde0",
          200: "#f6b9bf",
          300: "#f7d6c1",
          400: "#e8475a",
          500: "#d03749",
          600: "#b23039",
          700: "#8f2530",
          800: "#6b1c25",
          900: "#3d1118",
          950: "#22090d",
        },
        ink: {
          50: "#f3f5f6",
          100: "#e2e7e9",
          200: "#c4cdd1",
          300: "#9eabb1",
          400: "#75868e",
          500: "#56676f",
          600: "#3f4f56",
          700: "#314149",
          800: "#1f292e",
          900: "#14191c",
          950: "#0e1215",
        },
        steel: {
          300: "#b4c4cb",
          400: "#8fa5ae",
          500: "#5f7a85",
          600: "#4a616b",
          900: "#1b2a30",
        },
        wine: {
          300: "#eba7b2",
          400: "#d9798a",
          500: "#a8384f",
          600: "#862a3e",
          900: "#3a1520",
        },
        blood: {
          400: "#f0405f",
          500: "#eb143d",
          600: "#c40f31",
        },
        paper: {
          300: "#fde9da",
          400: "#fdddc6",
          500: "#e9c2a6",
          600: "#d1a586",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        mono: ["var(--font-fira)", "ui-monospace", "SFMono-Regular", "monospace"],
        vt323: ["var(--font-vt323)", "monospace"],
        brush: ["var(--font-brush)", "cursive"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
export default config

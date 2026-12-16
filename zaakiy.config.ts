import { defineStyleConfig } from "@zaakiyjs/styles";

const config = defineStyleConfig({
  brand: {
    identity: {
      name: "Sanu Khan",
      slug: "sanukhan"
    },
    colors: {
      primary: "#000000",
      accent: "#000000",
      background: "#FFFFFF",
      surface: "#F4F4F5",
      "surface-dark": "#000000",
      "surface-elevated": "#27272A",
      foreground: "#000000",
      muted: "#71717A",
      neutral: "#404040",
      "foreground-inverse": "#FFFFFF",
      "muted-inverse": "#D4D4D8",
      border: "#000000",
      "border-dark": "#71717A",
      focus: "#000000",
      danger: "#B91C1C"
    },
    spacing: {
      "0": "0px",
      "1": "0.25rem",
      "2": "0.5rem",
      "3": "0.75rem",
      "4": "1rem",
      "5": "1.25rem",
      "6": "1.5rem",
      "8": "2rem",
      "10": "2.5rem",
      "12": "3rem",
      "16": "4rem",
      "20": "5rem",
      "24": "6rem"
    },
    fonts: {
      brand: "'Sora', ui-sans-serif, system-ui, -apple-system, sans-serif",
      heading: "'Sora', ui-sans-serif, system-ui, -apple-system, sans-serif",
      sans: "'Sora', ui-sans-serif, system-ui, -apple-system, sans-serif",
      arabic: "'IBM Plex Sans Arabic', 'Sora', ui-sans-serif, system-ui, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    },
    radii: {
      none: "0px",
      sm: "4px",
      md: "10px",
      lg: "16px",
      full: "9999px"
    },
    shadows: {
      none: "none",
      subtle: "0 8px 24px -8px rgba(0, 0, 0, 0.12)"
    },
    typography: {
      fontSizes: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        md: "1.125rem",
        lg: "1.25rem",
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "3rem"
      },
      fontWeights: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800"
      },
      lineHeights: {
        none: "1.05",
        tight: "1.17",
        normal: "1.5",
        relaxed: "1.65"
      },
      letterSpacing: {
        tight: "-0.02em",
        normal: "0em",
        wide: "0.02em"
      }
    },
    motion: {
      durations: {
        feedback: "120ms",
        enter: "200ms",
        slow: "320ms"
      },
      easings: {
        standard: "cubic-bezier(0.2, 0, 0, 1)"
      }
    },
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px"
    },
    appearance: {
      light: {
        colors: {
          background: "#FFFFFF",
          surface: "#F4F4F5",
          foreground: "#000000",
          muted: "#71717A",
          border: "#000000",
          focus: "#000000"
        }
      },
      dark: {
        colors: {
          background: "#000000",
          surface: "#27272A",
          foreground: "#FFFFFF",
          muted: "#D4D4D8",
          border: "#71717A",
          focus: "#FFFFFF"
        }
      }
    }
  },
  mode: "light",
  safelist: []
});

export default config;

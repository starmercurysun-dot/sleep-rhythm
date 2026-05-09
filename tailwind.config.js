/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro Display"',
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        ios: {
          bg: "var(--ios-bg)",
          "bg-elevated": "var(--ios-bg-elevated)",
          label: "var(--ios-label)",
          "label-secondary": "var(--ios-label-secondary)",
          "label-tertiary": "var(--ios-label-tertiary)",
          separator: "var(--ios-separator)",
          tint: "var(--ios-tint)",
          "tint-secondary": "var(--ios-tint-secondary)",
          green: "var(--ios-green)",
          orange: "var(--ios-orange)",
          red: "var(--ios-red)",
        },
      },
      boxShadow: {
        card: "var(--ios-card-shadow)",
      },
      backdropBlur: {
        ios: "20px",
      },
    },
  },
  plugins: [],
};

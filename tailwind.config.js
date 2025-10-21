/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF7F50",
        secondary: "#0EA5E9",
        backgound: "#F8FAFC",
        surface: "#FFFFFF",
        muted: "#E2E8F0",
        text: {
          primary: "#1E293B",
          secondary: "#475569",
        },
        accent: "#FACC15",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 14px rgba(0, 0, 0, 0.08)",
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
}


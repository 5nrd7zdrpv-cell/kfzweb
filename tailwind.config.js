
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A0F1C",
        secondary: "#111827",
        accent: "#C6A75E",
        muted: "#6B7280",
        surface: "#F5F7FA"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 50px rgba(0,0,0,0.08)",
        premium: "0 30px 80px rgba(0,0,0,0.12)"
      }
    }
  },
  plugins: []
}

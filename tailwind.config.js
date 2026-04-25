/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["'Nunito'", "sans-serif"],
      },
      colors: {
        duo: {
          green: "#58CC02",
          "green-dark": "#46A302",
          "green-shadow": "#2D6E00",
          blue: "#1CB0F6",
          "blue-dark": "#0E8EC4",
          red: "#FF4B4B",
          "red-dark": "#CC2020",
          yellow: "#FFC800",
          purple: "#CE82FF",
          bg: "#F7F7F7",
          card: "#FFFFFF",
          text: "#3C3C3C",
          muted: "#AFAFAF",
        },
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.5rem",
      },
      boxShadow: {
        "duo-green": "0 6px 0 #46A302",
        "duo-blue": "0 6px 0 #0E8EC4",
        "duo-red": "0 6px 0 #CC2020",
        "duo-card": "0 4px 20px rgba(0,0,0,0.08)",
      },
      keyframes: {
        waveBar: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        catBounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        popIn: {
          "0%": { transform: "scale(0.8) translateY(10px)", opacity: 0 },
          "100%": { transform: "scale(1) translateY(0)", opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        waveBar: "waveBar 0.8s ease-in-out infinite",
        catBounce: "catBounce 2s ease-in-out infinite",
        popIn: "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards",
        shimmer: "shimmer 1.5s linear infinite",
      },
    },
  },
  plugins: [],
};

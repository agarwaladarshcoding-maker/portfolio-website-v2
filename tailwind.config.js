/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12161B",
        panel: "#1A2027",
        line: "#2A333D",
        text: "#E6EAEE",
        muted: "#98A6B3",
        teal: "#68B2A0",
        gold: "#E8B04B",
        sky: "#7FB4E0",
        rose: "#EC7C83",
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

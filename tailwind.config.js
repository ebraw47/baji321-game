/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1f5a51",
        accent: "#ffd84a",
        card: "#2f7a6d",
        cta: "#f0b429",
        "cta-icon": "#e09a12",
        secondary: "transparent",
      },
    },
  },
  plugins: [],
};

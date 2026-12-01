/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF8F4",
          warm: "#F3EFE6",
          card: "#FFFFFF",
        },
        emerald: {
          forest: "#0F2A24",
          deep: "#0A1E19",
          muted: "#1A3D35",
          sage: "#E6ECE9",
        },
        gold: {
          DEFAULT: "#C8963E",
          light: "#F6EFE0",
          dark: "#A3782A",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 12px 36px -12px rgba(15, 42, 36, 0.08)",
        card: "0 4px 20px -4px rgba(15, 42, 36, 0.05)",
      },
    },
  },
  plugins: [],
};

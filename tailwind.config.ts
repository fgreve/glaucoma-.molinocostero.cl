import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#166534",
        "primary-light": "#4ADE80",
        accent: "#0EA5E9",
        "bg-main": "#F0FDF4",
        "text-primary": "#14532D",
      },
    },
  },
  plugins: [],
};
export default config;

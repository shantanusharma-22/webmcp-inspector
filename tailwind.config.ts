import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./panel.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;

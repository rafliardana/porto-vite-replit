import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_PAGES ? "/porto-vite-replit/" : "/",
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true,
  },
});

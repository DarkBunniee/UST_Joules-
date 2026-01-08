import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API calls to CAP backend during development
      "/odata": "http://localhost:4004",
      "/chat": "http://localhost:4004",
    },
  },
});

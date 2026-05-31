import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Semua request /api/... diteruskan ke server API sumbarprov
      "/api": {
        target: "https://api-web.sumbarprov.go.id",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
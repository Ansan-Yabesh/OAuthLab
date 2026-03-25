import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // ✅ This makes Vite serve index.html for ALL routes
    // so React Router can handle /auth/success, /home, etc.
    historyApiFallback: true,
    proxy: {
      // Only proxy actual backend API calls (non-token routes)
      "/auth/google": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      "/auth/github": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      "/auth/me": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      "/auth/logout": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});

import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative base so the built app also works when opened from any folder or static host.
  base: "./",
  plugins: [react(), tailwindcss()],
});

import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative base so the built app also works when opened from any folder or static host (GitHub Pages).
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    rolldownOptions: {
      output: {
        // Libraries change far less often than the app, so each gets its own long-cached chunk
        // and the browser downloads them in parallel with the app code.
        codeSplitting: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/, priority: 30 },
            { name: "radix", test: /node_modules[\\/](@radix-ui|radix-ui|@floating-ui|tailwind-merge|clsx|aria-hidden|react-remove-scroll[^\\/]*|use-callback-ref|use-sidecar|tslib|get-nonce|detect-node-es)[\\/]/, priority: 20 },
            { name: "content", test: /src[\\/]data[\\/]lectures[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
});

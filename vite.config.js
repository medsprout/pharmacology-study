import { createHash } from "node:crypto";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Production Content Security Policy, delivered as a <meta> tag because GitHub Pages cannot send
// response headers. The one inline script (theme before first paint) is allowed by its SHA-256
// hash, computed here at build time so it can never drift from the script it protects.
// Dev is left alone: Vite's HMR client and React Refresh need inline scripts and websockets.
// frame-ancestors, HSTS and X-Frame-Options only work as real headers: see public/_headers.
function contentSecurityPolicy() {
  return {
    name: "medsprout-csp",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          (m) => `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`,
        );
        const policy = [
          "default-src 'self'",
          `script-src 'self' ${hashes.join(" ")}`,
          // Radix's scroll lock and Motion write style tags/attributes at runtime.
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob:",
          "font-src 'self' data:",
          "connect-src 'self'",
          "manifest-src 'self'",
          "media-src 'self'",
          "worker-src 'none'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'none'",
          "upgrade-insecure-requests",
        ].join("; ");
        return html.replace("<head>", `<head>\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`);
      },
    },
  };
}

export default defineConfig({
  // Relative base so the built app also works when opened from any folder or static host (GitHub Pages).
  base: "./",
  plugins: [react(), tailwindcss(), contentSecurityPolicy()],

  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    // Never publish source maps: they would hand out the full original source.
    sourcemap: false,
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

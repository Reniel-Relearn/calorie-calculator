import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const buildId = randomUUID();

export default defineConfig({
  define: { __CALORIECHECK_BUILD__: JSON.stringify(buildId) },
  plugins: [{
    name: "release-metadata",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify({ buildId }) });
    },
  }],
  server: {
    fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.vercel/**", "**/CalorieCheck-Mobile-UI/**", "**/assets/reference/**"] },
  },
  build: {
    sourcemap: false,
    rolldownOptions: {
      input: {
        app: fileURLToPath(new URL("./index.html", import.meta.url)),
        foundations: fileURLToPath(new URL("./prototypes/v2-foundations/index.html", import.meta.url)),
      },
    },
  },
});

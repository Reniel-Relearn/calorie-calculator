import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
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

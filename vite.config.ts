import { defineConfig } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";

export default defineConfig({
  plugins: [zaakiyPlugin()],
  build: {
    target: "es2022",
    cssCodeSplit: true,
    sourcemap: false
  }
});

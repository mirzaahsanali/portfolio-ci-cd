import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// base must match the GitHub repository name, because GitHub Pages serves
// a project site from https://<user>.github.io/<repository>/
export default defineConfig({
  base: "/portfolio-ci-cd/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});

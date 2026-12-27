import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const isGitHubPages = loadEnv(mode, ".", "GITHUB_PAGES")["GITHUB_PAGES"] === "true";
  return {
    base: isGitHubPages ? "/MuthuKumarKoodalingam/" : "/",
    plugins: [react(), tailwindcss()],
  };
});

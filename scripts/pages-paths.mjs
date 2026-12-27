// Vite handles the entry point. Pages copied from public/ keep root-relative URLs.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
if (process.env.GITHUB_PAGES === "true") {
  const base = "/MuthuKumarKoodalingam/";
  for (const page of readdirSync("dist", { recursive: true })) {
    if (!page.endsWith(".html") || page === "index.html") continue;
    const file = join("dist", page);
    const html = readFileSync(file, "utf8");
    writeFileSync(file, html.replace(/\b(href|src)="\/(?!\/)/g, '$1="' + base));
  }
}

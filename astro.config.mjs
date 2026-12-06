import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { site } from "./src/config/site.ts";

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  output: "static",
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/404") && !page.includes("/thank-you") && !page.endsWith("/robots.txt"),
    }),
    {
      name: "trailing-slash-redirects",
      hooks: {
        "astro:build:done": ({ dir, pages }) => {
          const seen = new Set();
          const lines = ["", "# Trailing-slash canonical redirects, generated at build"];
          for (const page of pages) {
            let path = page.pathname || "";
            if (!path.startsWith("/")) path = `/${path}`;
            if (path === "/" || path.includes(".") || path.includes("404")) continue;
            if (!path.endsWith("/")) path = `${path}/`;
            const bare = path.slice(0, -1);
            if (!bare || seen.has(bare)) continue;
            seen.add(bare);
            lines.push(`${bare} ${path} 301`);
          }
          appendFileSync(fileURLToPath(new URL("./_redirects", dir)), `${lines.join("\n")}\n`);
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

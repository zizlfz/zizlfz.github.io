import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://zizlfz.github.io",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  integrations: [sitemap()],
  // old Hugo aliases
  redirects: {
    "/note/": "/notes/",
    "/note/my-first-note/": "/notes/my-first-note/",
  },
  markdown: { shikiConfig: { theme: "monokai" } },
});

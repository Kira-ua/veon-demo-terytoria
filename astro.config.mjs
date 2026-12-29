import { defineConfig } from "astro/config";
import { readdir, readFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/** Astro also copies the image masters into the build; the page uses only their resized versions, so the rest is removed. */
const dropUnusedImages = {
  name: "drop-unused-images",
  hooks: {
    "astro:build:done": async ({ dir, logger }) => {
      const files = (await readdir(dir, { recursive: true })).map((f) => f.replaceAll("\\", "/"));
      const text = (await Promise.all(files.filter((f) => /\.(html|css|js)$/.test(f)).map((f) => readFile(new URL(f, dir), "utf8")))).join("\n");
      const unused = files.filter((f) => /^_astro\/.+\.(jpe?g|png|webp|avif)$/.test(f) && !text.includes(f.split("/").pop()));
      await Promise.all(unused.map((f) => rm(fileURLToPath(new URL(encodeURI(f), dir)))));
      logger.info(`removed ${unused.length} unused images`);
    },
  },
};

// `site` makes og:image absolute. Another address: SITE_URL=https://… npm run build. The folder comes from `--base`.
export default defineConfig({
  site: process.env.SITE_URL || "https://kira-ua.github.io",
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [dropUnusedImages],
});

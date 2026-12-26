import fs from "node:fs/promises";
import { PROJECTS } from "../src/consts.js";

await Promise.all(
  PROJECTS.map(async ({ slug }) => {
    const dir = `public/projects/${slug}`;
    await fs.cp(`../${slug}`, dir, { recursive: true });
    const file = dir + "/index.html";
    const html = await fs.readFile(file, "utf8");
    const canonical = `<link rel="canonical" href="https://www.javascript100.dev/${slug}">`;
    await fs.writeFile(
      file,
      /<head\b/i.test(html)
        ? html.replace(/<head\b[^>]*>/i, "$&" + canonical)
        : canonical + html,
    );
  }),
);

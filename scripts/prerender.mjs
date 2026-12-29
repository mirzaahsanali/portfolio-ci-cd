// Runs after both Vite builds. Puts the rendered page into dist/index.html
// so the published HTML already contains the sections.
import { readFile, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const page = new URL("../dist/index.html", import.meta.url);
const placeholder = '<div id="root"></div>';

const html = await readFile(page, "utf8");
if (!html.includes(placeholder)) {
  throw new Error(`Could not find ${placeholder} in dist/index.html`);
}

await writeFile(page, html.replace(placeholder, () => `<div id="root">${render()}</div>`));
console.log("Prerendered dist/index.html");

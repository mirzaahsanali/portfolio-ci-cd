// Smoke tests for the built site. Run "npm run build" first.
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const BASE = "/portfolio-ci-cd/";
const DIST = join(import.meta.dirname, "..", "dist");
const html = readFileSync(join(DIST, "index.html"), "utf8");

test("page has a title, a viewport tag and a description", () => {
  assert.match(html, /<title>[^<]*\S[^<]*<\/title>/, "title is missing or empty");
  assert.match(html, /<meta name="viewport" content="[^"]+"/, "viewport tag is missing");
  assert.match(html, /<meta name="description" content="[^"]+"/, "description is missing");
});

test("about, skills, projects and contact sections are present", () => {
  for (const id of ["about", "skills", "projects", "contact"]) {
    assert.ok(html.includes(`<section id="${id}"`), `section with id "${id}" is missing`);
  }
});

test("every local file the page refers to exists under the base path", () => {
  const links = [...html.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)].map((match) => match[1]);
  // Skip other websites, mail and phone links, inline data and #section links
  const localFiles = [...new Set(links)].filter((link) => !/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(link));

  assert.ok(localFiles.length > 0, "no local files found in the page");
  for (const link of localFiles) {
    assert.ok(link.startsWith(BASE), `${link} does not start with ${BASE}`);
    const path = decodeURIComponent(link.slice(BASE.length).split(/[?#]/)[0]);
    const file = join(DIST, path);
    assert.ok(existsSync(file) && statSync(file).isFile(), `${link} is missing from dist`);
  }
});

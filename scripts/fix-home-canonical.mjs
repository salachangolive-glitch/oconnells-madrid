#!/usr/bin/env node
/**
 * Next metadata may omit the trailing slash on locale index canonicals.
 * Align baked HTML with sitemap hreflang (/, /es/, /de/).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://oconnellsmadrid.es").replace(
  /\/$/,
  "",
);

function patch(file, rules) {
  if (!existsSync(file)) return false;
  let html = readFileSync(file, "utf8");
  const before = html;
  for (const [re, repl] of rules) {
    html = html.replace(re, repl);
  }
  if (html !== before) {
    writeFileSync(file, html);
    return true;
  }
  return false;
}

const host = SITE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const enRules = [
  [new RegExp(`(<link rel="canonical" href=")${host}(")`, "g"), `$1${SITE}/$2`],
  [
    new RegExp(`(<link rel="alternate" hrefLang="en" href=")${host}(")`, "g"),
    `$1${SITE}/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="x-default" href=")${host}(")`, "g"),
    `$1${SITE}/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="es" href=")${host}/es(")`, "g"),
    `$1${SITE}/es/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="de" href=")${host}/de(")`, "g"),
    `$1${SITE}/de/$2`,
  ],
  [
    new RegExp(`(<meta property="og:url" content=")${host}(")`, "g"),
    `$1${SITE}/$2`,
  ],
];

const esRules = [
  [
    new RegExp(`(<link rel="canonical" href=")${host}/es(")`, "g"),
    `$1${SITE}/es/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="es" href=")${host}/es(")`, "g"),
    `$1${SITE}/es/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="en" href=")${host}(")`, "g"),
    `$1${SITE}/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="x-default" href=")${host}(")`, "g"),
    `$1${SITE}/$2`,
  ],
  [
    new RegExp(`(<link rel="alternate" hrefLang="de" href=")${host}/de(")`, "g"),
    `$1${SITE}/de/$2`,
  ],
  [
    new RegExp(`(<meta property="og:url" content=")${host}/es(")`, "g"),
    `$1${SITE}/es/$2`,
  ],
];

let changed = 0;
if (patch(join(OUT, "index.html"), enRules)) changed++;
if (patch(join(OUT, "es.html"), esRules)) changed++;

console.log(`[fix-home-canonical] patched ${changed} home HTML file(s)`);
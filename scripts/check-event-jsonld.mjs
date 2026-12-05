#!/usr/bin/env node
/**
 * Build guard: every Event / SportsEvent node in static HTML JSON-LD must include
 * organizer (@type Organization with name + url). Mirrors Dubliners check-event-jsonld.
 *
 * Usage: node scripts/check-event-jsonld.mjs [outDir]
 * Default outDir: ./out
 */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const outDir = process.argv[2] ? join(ROOT, process.argv[2]) : join(ROOT, "out");

if (!existsSync(outDir)) {
  console.error(`check-event-jsonld: missing ${outDir} — run next build first`);
  process.exit(1);
}

const EVENT_TYPES = new Set([
  "Event",
  "SportsEvent",
  "BroadcastEvent",
  "MusicEvent",
  "SocialEvent",
  "ScreeningEvent",
  "FoodEvent",
  "ComedyEvent",
]);

function nodeTypes(n) {
  const t = n?.["@type"];
  if (!t) return [];
  return Array.isArray(t) ? t : [t];
}

function walk(n, hits) {
  if (n == null) return;
  if (Array.isArray(n)) {
    for (const item of n) walk(item, hits);
    return;
  }
  if (typeof n !== "object") return;
  for (const t of nodeTypes(n)) {
    if (EVENT_TYPES.has(t)) hits.push(n);
  }
  for (const v of Object.values(n)) {
    if (typeof v === "object") walk(v, hits);
  }
}

function organizerOk(org) {
  if (!org || typeof org !== "object") return false;
  const types = nodeTypes(org);
  if (!types.includes("Organization") && !types.includes("LocalBusiness")) return false;
  return Boolean(org.name && org.url);
}

function walkHtmlFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkHtmlFiles(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

const htmlFiles = walkHtmlFiles(outDir);
let events = 0;
const failures = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, raw] of blocks) {
    let data;
    try {
      data = JSON.parse(raw.trim());
    } catch {
      continue;
    }
    const hits = [];
    walk(data, hits);
    for (const ev of hits) {
      events += 1;
      if (!organizerOk(ev.organizer)) {
        failures.push({
          file: relative(ROOT, file),
          id: ev["@id"] ?? ev.name ?? "(no id)",
          type: nodeTypes(ev).join("/"),
        });
      }
    }
  }
}

if (failures.length) {
  console.error(`check-event-jsonld FAIL: ${failures.length} Event node(s) without organizer`);
  for (const f of failures.slice(0, 40)) {
    console.error(`  ${f.file}  ${f.type}  ${f.id}`);
  }
  if (failures.length > 40) console.error(`  … and ${failures.length - 40} more`);
  process.exit(1);
}

console.log(`check-event-jsonld OK (${events} Event nodes in ${htmlFiles.length} HTML files)`);
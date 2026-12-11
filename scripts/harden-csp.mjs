// After `next build`: give every prerendered page a CSP <meta> listing the hashes of its own
// inline scripts. Combined with the header policy (browsers enforce both), no other inline
// script can run, and pages stay static.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = ".next/server/app";
const files = readdirSync(root, { recursive: true }).filter((f) => String(f).endsWith(".html"));
if (files.length === 0) {
  const listing = (dir) => { try { return readdirSync(dir).slice(0, 30).join(", "); } catch { return "(missing)"; } };
  throw new Error(`harden-csp: no prerendered pages found. .next: [${listing(".next")}] .next/server: [${listing(".next/server")}] .next/server/app: [${listing(root)}] cwd: ${process.cwd()} non-fallback html under .next: [${(() => { try { return readdirSync(".next", { recursive: true }).filter((p) => String(p).endsWith(".html") && !String(p).startsWith("cache") && !String(p).includes("prerender-fallback")).slice(0, 12).join(", "); } catch { return "?"; } })()}]`);
}

for (const file of files) {
  const path = join(root, String(file));
  const html = readFileSync(path, "utf8").replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/g, "");
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || body === "") continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${[...hashes].join(" ")}">`;
  if (!html.includes("<head>")) throw new Error(`harden-csp: no <head> in ${file}`);
  writeFileSync(path, html.replace("<head>", `<head>${meta}`));
}
console.log(`harden-csp: hashed inline scripts on ${files.length} static pages.`);

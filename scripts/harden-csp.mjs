// After `next build`: give every prerendered page a CSP <meta> listing the hashes of its own
// inline scripts. Combined with the header policy (browsers enforce both), no other inline
// script can run, and pages stay static.
//
// Where prerendered HTML lives depends on the build: a local build writes it to .next/server/app;
// the Vercel build (Next adapter) keeps it in .next/server/route-cache and copies fallbacks to
// .next/output. Every copy is hardened, and the build fails if the pages that must be hardened
// are missing or any HTML copy is left without its policy.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roots = [".next/server/app", ".next/server/route-cache", ".next/server/pages", ".next/output"];
const targets = roots.filter((root) => existsSync(root)).flatMap((root) => readdirSync(root, { recursive: true }).map((f) => join(root, String(f))).filter((f) => f.endsWith(".html")));
const primary = targets.filter((f) => f.startsWith(join(".next", "server", "app")) || f.startsWith(join(".next", "server", "route-cache")));
if (primary.length < 20) {
  throw new Error(`harden-csp: expected the prerendered pages, found ${primary.length} (of ${targets.length} HTML files). Check the build output layout.`);
}

const marker = /<meta http-equiv="Content-Security-Policy"[^>]*>/g;
for (const path of targets) {
  const html = readFileSync(path, "utf8").replace(marker, "");
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || body === "") continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${[...hashes].join(" ")}">`;
  if (!html.includes("<head>")) throw new Error(`harden-csp: no <head> in ${path}`);
  writeFileSync(path, html.replace("<head>", `<head>${meta}`));
}

const unhardened = targets.filter((path) => !readFileSync(path, "utf8").includes('http-equiv="Content-Security-Policy"'));
if (unhardened.length) throw new Error(`harden-csp: ${unhardened.length} HTML files have no policy, e.g. ${unhardened[0]}`);
console.log(`harden-csp: hashed inline scripts on ${targets.length} HTML files (${primary.length} prerendered pages).`);

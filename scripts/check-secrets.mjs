// Small offline secret and private-material scan of what we author and what we ship.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src", "public", "scripts", "tests", ".github", ".env.example", ".next/static"];
const patterns = {
  "private key": /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  "AWS access key": /\bAKIA[0-9A-Z]{16}\b/,
  "GitHub token": /\bgh[pousr]_[A-Za-z0-9]{36,}\b/,
  "API secret key": /\bsk-[A-Za-z0-9_-]{24,}\b/,
  "JWT": /\beyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\./,
  "hardcoded password": /\b(password|passwd|secret)\s*[:=]\s*["'][^"'\s]{8,}["']/i,
};
const files = (path) =>
  !existsSync(path) ? [] : statSync(path).isDirectory() ? readdirSync(path).flatMap((f) => files(join(path, f))) : [path];

const findings = [];
for (const file of roots.flatMap(files)) {
  if (file.startsWith("public") && /\.(pdf|docx?|xlsx?|md|txt)$/i.test(file)) findings.push(`${file}: document in public folder`);
  if (/\.(png|webp|avif|jpe?g|woff2?)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const [name, pattern] of Object.entries(patterns)) if (pattern.test(text)) findings.push(`${file}: ${name}`);
}
if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
console.log("check-secrets: no matches.");

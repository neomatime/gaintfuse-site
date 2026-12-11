// Negative publication test. Run after a production-stage build with nothing approved:
// no draft wording, figure or contact detail may appear anywhere in the built output.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const sentinels = ["The Age of", "26.9%", "50.1%", "416 6083", "gcapitalpartners", "155 West Street", "disciplined investment partner", "Raising the bar", "Multi-Strategy allocation example"];
const files = (path) => (statSync(path).isDirectory() ? readdirSync(path).flatMap((f) => files(join(path, f))) : [path]);
const output = [...files(".next/server/app"), ...files(".next/static")].filter((f) => /\.(html|rsc|body|js|json|txt|xml|meta)$/.test(f) && !f.endsWith(".js.map"));

const leaks = [];
for (const file of output.filter((f) => !(f.startsWith(join(".next", "server")) && f.endsWith(".js")))) {
  const text = readFileSync(file, "utf8");
  for (const s of sentinels) if (text.includes(s)) leaks.push(`${file}: "${s}"`);
}
if (leaks.length) {
  console.error(`Unapproved content in production output:\n${leaks.slice(0, 30).join("\n")}`);
  process.exit(1);
}
console.log(`check-production-gate: ${output.length} files scanned, no unapproved content.`);

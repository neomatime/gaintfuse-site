// Lists every record still awaiting an exact-version approval, with the hash to approve.
// Exits non-zero while anything is unapproved. Needs Node 22.18+ (built-in TypeScript).
import { register } from "node:module";

register("./ts-resolve.mjs", import.meta.url);

const load = (path) => import(new URL(`../src/${path}`, import.meta.url));
const [{ pages }, { articles }, { allocationDatasets }, { performanceDatasets }, { company }, { chrome }, { approvals }, { contentHash, isApproved }] = await Promise.all([
  load("content/pages/index.ts"),
  load("content/articles/index.ts"),
  load("content/datasets/allocation.ts"),
  load("content/datasets/performance.ts"),
  load("content/company.ts"),
  load("content/navigation.ts"),
  load("content/manifest.ts"),
  load("lib/content/publication.ts"),
]);

const records = [...pages, ...articles, ...allocationDatasets, ...performanceDatasets, company, chrome];
const pending = records.filter((r) => !isApproved(r, approvals));
for (const record of pending) console.log(`${record.id.padEnd(40)} ${contentHash(record)}`);
console.log(`\n${records.length - pending.length}/${records.length} records approved for publication.`);
if (pending.length) process.exit(1);

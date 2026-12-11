import { createHash } from "node:crypto";
import type { Approval } from "@/content/types";

function stable(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([k, v]) => `${JSON.stringify(k)}:${stable(v)}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

export const contentHash = (record: unknown) => createHash("sha256").update(stable(record)).digest("hex");

/** Fail closed: exact hash, independent reviewer, not revoked, not expired. */
export function isApproved(record: { id: string }, approvals: Approval[], now = new Date()): boolean {
  const hash = contentHash(record);
  return approvals.some(
    (a) =>
      a.recordId === record.id &&
      a.hash === hash &&
      a.author.trim() !== "" &&
      a.reviewer.trim() !== "" &&
      a.author !== a.reviewer &&
      !a.revokedAt &&
      (!a.expiresAt || new Date(a.expiresAt) > now),
  );
}

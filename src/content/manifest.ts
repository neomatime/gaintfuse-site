import type { Approval } from "./types";

/**
 * Exact-version publication approvals (spec 07 §4). Empty: nothing in Build 01 is cleared
 * for public release, so a production-stage build renders no editorial content.
 * Run `pnpm check:release` to print the current hash of every record awaiting approval.
 */
export const approvals: Approval[] = [];

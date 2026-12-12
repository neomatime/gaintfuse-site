import { z } from "zod";

/**
 * Hosts the client has verified in writing as its official investor provider.
 * Empty until decision D07 is closed. Adding a host is a reviewed code change.
 */
export const APPROVED_INVESTOR_HOSTS: readonly string[] = [];

const blank = (value: unknown) => (value === "" ? undefined : value);

const envSchema = z.object({
  DEPLOYMENT_STAGE: z.preprocess(blank, z.enum(["development", "uat", "production"]).default("development")),
  SITE_ORIGIN: z.preprocess(blank, z.url({ protocol: /^https$/ }).optional()),
  INVESTOR_ACCESS_URL: z.preprocess(blank, z.string().optional()),
  INVESTOR_RECOVERY_URL: z.preprocess(blank, z.string().optional()),
  CONTACT_MODE: z.preprocess(blank, z.enum(["preview", "approved-mailto"]).default("preview")),
  CONTACT_PUBLIC_EMAIL: z.preprocess(blank, z.email().optional()),
  ANALYTICS_MODE: z.preprocess(blank, z.literal("off").default("off")),
});

/** Returns the URL only if it is https, credential-free and on an approved host. */
export function approvedExternalUrl(value: string | undefined, hosts: readonly string[]): string | null {
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || !hosts.includes(url.hostname)) return null;
  return url.href;
}

/**
 * Development only: lets a reviewer point the investor choices at the separate local demo app
 * (http://localhost:PORT). Never applies to uat or production, and never to any other host.
 */
export function localDemoUrl(value: string | undefined, stage: string): string | null {
  if (!value || stage !== "development") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" || url.hostname !== "localhost" || url.username || url.password) return null;
  return url.href;
}

export function readConfig(env: Record<string, string | undefined> = process.env) {
  const parsed = envSchema.parse(env);
  const production = parsed.DEPLOYMENT_STAGE === "production";
  if (production && !parsed.SITE_ORIGIN) throw new Error("SITE_ORIGIN is required for a production build.");
  return {
    stage: parsed.DEPLOYMENT_STAGE,
    production,
    origin: parsed.SITE_ORIGIN?.replace(/\/$/, "") ?? null,
    investorAccessUrl: approvedExternalUrl(parsed.INVESTOR_ACCESS_URL, APPROVED_INVESTOR_HOSTS) ?? localDemoUrl(parsed.INVESTOR_ACCESS_URL, parsed.DEPLOYMENT_STAGE),
    investorRecoveryUrl: approvedExternalUrl(parsed.INVESTOR_RECOVERY_URL, APPROVED_INVESTOR_HOSTS),
    contactEmail: parsed.CONTACT_MODE === "approved-mailto" ? (parsed.CONTACT_PUBLIC_EMAIL ?? null) : null,
  };
}

export const siteConfig = readConfig();

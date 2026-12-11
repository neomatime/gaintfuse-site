import type { NextConfig } from "next";

const stage = process.env.DEPLOYMENT_STAGE ?? "development";
const isDev = process.env.NODE_ENV === "development";

// Static pages additionally receive a per-page script hash policy (scripts/harden-csp.mjs).
// Browsers enforce both policies, so inline scripts are limited to the hashed ones.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  // Third-party frames: the office map (contact) and the Multi-Strategy film, which loads only after play.
  "frame-src https://www.google.com https://www.youtube-nocookie.com",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HSTS is deliberately absent until the production domain and TLS are reviewed (spec 03 §4).
  ...(stage === "production" ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75, 90] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default config;

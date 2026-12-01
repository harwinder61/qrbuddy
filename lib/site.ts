// Single source of truth for the public host. Override per environment with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://resources.qrbuddy.in"
).replace(/\/$/, "");

// The QRBuddy web app (login). Lives on the apex, not on this site.
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://qrbuddy.in"
).replace(/\/$/, "");

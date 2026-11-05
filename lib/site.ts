// Single place for the canonical site URL and the app/portal login URL.
// Override per environment with NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_PORTAL_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrbuddy.in"
).replace(/\/$/, "");

export const PORTAL_URL = (
  process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.qrbuddy.in"
).replace(/\/$/, "");

export const PORTAL_LOGIN_URL = `${PORTAL_URL}/login?redirect=/admin/e-ticket/`;

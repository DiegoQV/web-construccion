// Set SITE_URL to the public HTTPS origin before building outside Vercel.
const origin = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const siteUrl = new URL(origin || `http://localhost:${process.env.PORT || 3000}`).origin;
export const indexable = Boolean(origin) && process.env.VERCEL_ENV !== "preview";

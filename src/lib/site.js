const FALLBACK_SITE_URL = "https://useful.tools";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) {
    return fromEnv;
  }

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.replace(/\/$/, "");
  if (vercel) {
    return vercel.startsWith("http") ? vercel : `https://${vercel}`;
  }

  return FALLBACK_SITE_URL;
}

export const siteName = "Useful tools";

export const siteDescription =
  "Free online tools for file conversion, QR codes, unit and currency conversion, and quick network checks — no install required.";

const FALLBACK_SITE_URL = "https://www.freeutil.online";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) {
    return fromEnv;
  }

  return FALLBACK_SITE_URL;
}

export const siteName = "Useful tools";

export const siteDescription =
  "Free online tools for file conversion, QR codes, unit and currency conversion, and quick network checks — no install required.";

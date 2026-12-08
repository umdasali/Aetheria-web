const raw =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const SITE_URL = raw.replace(/\/$/, "");
export const SITE_NAME = "ZiriVerse";
export const SITE_TAGLINE = "Simple, secure Android apps";
export const SITE_DESCRIPTION =
  "ZiriVerse builds simple, secure Android apps with no accounts, no ads and no tracking: Ziri Browser, plus KryptSafe and BillZiri coming soon.";
export const CONTACT_EMAIL = "ziriverse@gmail.com";
export const PLAY_DEV_URL = "https://play.google.com/store/apps/dev?id=8760359777522446671";
export const BROWSER_PRIVACY_URL = "https://umdasali.github.io/ziri-browser/privacy.html";
/** Bump when content changes meaningfully; used for sitemap lastModified. */
export const LAST_UPDATED = "2026-12-09";

export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

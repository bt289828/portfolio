/**
 * Canonical site URL. Resolution order:
 * 1. NEXT_PUBLIC_SITE_URL — set this once a custom domain exists.
 * 2. The public link on production deployments.
 * 3. VERCEL_PROJECT_PRODUCTION_URL — injected by Vercel at build time.
 * 4. localhost for development.
 */
const PUBLIC_URL = "https://bharatsinghdev.vercel.app";

function resolveSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);

  if (process.env.VERCEL_ENV === "production") return new URL(PUBLIC_URL);

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);

  return new URL(`http://localhost:${process.env.PORT ?? 3000}`);
}

export const siteUrl = resolveSiteUrl();

export const sourceRepo = "https://github.com/bt289828/portfolio";

// A build-time public origin, not a runtime secret.
export const DEFAULT_SITE_URL = "https://orimae-parfums.vercel.app";

export function getSiteOrigin(value = DEFAULT_SITE_URL) {
  const url = new URL(value || DEFAULT_SITE_URL);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path, credentials, or query.");
  }
  return url.origin;
}

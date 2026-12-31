// Central source of truth for ORIMAE's public product identity and canonical URL.
import { getSiteOrigin } from "./site-origin.mjs";

export const SITE_URL = getSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_NAME = "ORIMAE";
export const PRODUCT_NAME = "ORIMAE Nº 01";
export const SITE_TITLE = "ORIMAE Nº 01 — Botanical Eau de Parfum";
export const SOCIAL_TITLE = "ORIMAE Nº 01 — Between Nature and Skin";

export const SITE_DESCRIPTION =
  "ORIMAE Nº 01 is a botanical Eau de Parfum shaped by violet, iris, mineral air and soft woods. A quiet composition made to live close to the skin.";

export const SITE_KEYWORDS = [
  "ORIMAE",
  "ORIMAE Nº 01",
  "botanical fragrance",
  "Eau de Parfum",
  "violet fragrance",
  "iris perfume",
  "niche fragrance",
  "botanical perfume",
  "fragrance house",
];

import test from "node:test";
import assert from "node:assert/strict";
import { getSiteOrigin, DEFAULT_SITE_URL } from "../lib/site-origin.mjs";
test("keeps legacy origin when unset", () => assert.equal(getSiteOrigin(), DEFAULT_SITE_URL));
test("accepts explicit deployment origin", () => assert.equal(getSiteOrigin("https://orimae.apps.enex.studio/"), "https://orimae.apps.enex.studio"));
test("rejects unexpected paths, HTTP, credentials and query", () => {
  for (const value of ["http://example.com", "https://example.com/path", "https://x:y@example.com", "https://example.com?q=x", "https://example.com/#test"]) assert.throws(() => getSiteOrigin(value));
});

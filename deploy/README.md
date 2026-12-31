# ORIMAE — Coolify static deployment

## Recommended: no build on the VPS

1. Build the repo's multi-stage Dockerfile **off the VPS** (local builder or manual GitHub workflow).
2. On GitHub, Actions → Build static container → Run workflow. Leave publish unchecked to validate only. Enable publish explicitly when ready to create the GHCR image. The tag is `ghcr.io/jhonatan-oliveiradev/orimae:sha-<commit>`. Do not use a mutable latest tag for production.
3. Verify the image is accessible to the VPS registry account. Configure Coolify → New Resource → Docker Image (not Git / Railpack / Nixpacks), image/tag or verified digest, exposed internal port **8080**, HTTPS domain `https://orimae.apps.enex.studio` (suggested), health path `/healthz`. No volumes, database, Node runtime, or environment variables are required at runtime.
4. Deploy one app at a time and smoke-test home, OG and sitemap. Verify 404 behavior and that no application build is running on the VPS. Keep one previous verified image for rollback.

The multi-stage Dockerfile is also usable directly by Coolify as a fallback, but that would create build cache on the VPS. Do not use broad Docker prune or disable security checks. The prebuilt Docker Image route avoids repository clones, Node dependencies and compilation cache on the VPS, **not** the final image's static assets or temporarily retained rollback image.

## Public URL

For the ORIMAE container, the build argument `NEXT_PUBLIC_SITE_URL` defaults to `https://orimae.apps.enex.studio`. Use the intended HTTPS origin when building; canonical, Open Graph, robots and sitemap are generated for that same origin. The original default remains for a normal Vercel build without this argument. Do not change the public URL at runtime; rebuild the static artifact instead.

Build locally (outside VPS):

```sh
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://orimae.apps.enex.studio -t orimae:local .
docker run --rm -p 127.0.0.1:18080:8080 orimae:local
```

For source validation, `npm ci` and `npm run build` generate `dist/`.
Static browser caching: hashed Next bundles immutable; named media revalidated after one day; HTML no-cache. No server-side build or proxy cache is configured.

Refs: [Coolify Docker Image](https://coolify.io/docs/applications/deployments/docker-image) · [Next.js static export](https://nextjs.org/docs/app/guides/static-exports).

Build dependencies are pinned by the lockfile; local Fontsource copies preserve the original typefaces without a network font request during production builds. OFL licenses remain under public/licenses. The Docker build retains a high-severity production dependency audit gate.

The pull-request workflow validates the actual Docker image without publishing. Manual dispatch is reserved for opt-in publication.

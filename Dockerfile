# syntax=docker/dockerfile:1
# The build runs off-server. The final image contains only the static export.
FROM node:22-bookworm-slim@sha256:c88745c2d38bc82ba20d2bdfdb18423b1d2b8968dbcfc6dbae140044ed14b31e AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund --cache /tmp/npm-cache \
    && npm audit --omit=dev --audit-level=high --cache /tmp/npm-cache \
    && rm -rf /tmp/npm-cache
COPY . .
ARG NEXT_PUBLIC_SITE_URL=https://orimae.apps.enex.studio
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
RUN npm run build \
    && test -f dist/index.html && test -f dist/404.html && test -f dist/og/orimae-no-01.jpg \
    && rm -rf .next/cache

FROM nginxinc/nginx-unprivileged:alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e AS runtime
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

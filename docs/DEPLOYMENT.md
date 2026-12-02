# Deployment guide

NostalgiaVerse can be deployed as a Node.js application or a Docker container. The instructions below avoid inventing provider-specific endpoints or prices.

## Production checklist

Before a public launch:

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the HTTPS origin.
- [ ] Use a strong, unique PostgreSQL password and private network access.
- [ ] Store secrets in the host's secret manager, not in the image or repository.
- [ ] Run `npx prisma migrate deploy` before starting the new app version. The initial migration is in `prisma/migrations/20261202000000_init`.
- [ ] Configure automated database backups and test restoration.
- [ ] Configure HTTPS and secure cookies for the future auth phase.
- [ ] Add error monitoring and privacy-conscious uptime checks.
- [ ] Complete security, accessibility and performance testing.
- [ ] Complete cultural review and legal/child-safety review for launch countries.
- [ ] Configure media storage, upload scanning and moderation before enabling uploads.
- [ ] Configure payment provider credentials only after webhook and entitlement tests.

## Docker

Build:

```bash
docker build -t nostalgiaverse:latest .
```

Run:

```bash
docker run --rm -p 3000:3000 --env-file .env nostalgiaverse:latest
```

The container listens on `0.0.0.0:3000`. Put it behind a reverse proxy or managed load balancer that terminates HTTPS.

### Docker Compose with PostgreSQL

For a small private deployment, you can extend the included `docker-compose.yml` with an app service. Keep the database volume persistent and do not expose PostgreSQL publicly.

```yaml
services:
  app:
    build: .
    restart: unless-stopped
    env_file: .env
    environment:
      DATABASE_URL: postgresql://nostalgia:CHANGE_ME@postgres:5432/nostalgiaverse?schema=public
      NEXT_PUBLIC_SITE_URL: https://nostalgia.example.com
    ports:
      - "3000:3000"
    depends_on:
      postgres:
        condition: service_healthy
```

Use a real secret mechanism rather than committing the example password.

## Node.js host

Requirements:

- Node.js 20+
- PostgreSQL 16+
- A process manager or platform that restarts the app
- HTTPS at the platform or reverse proxy

Commands:

```bash
npm ci
npm run build
npx prisma migrate deploy
npm run start
```

`npm run start` uses Next.js's production server. For a multi-instance deployment, use the platform's supported Next.js runtime and ensure all instances share the same database and media storage.

## Environment variables

At minimum:

```text
DATABASE_URL=postgresql://...
NEXT_PUBLIC_SITE_URL=https://your-domain.example
DEMO_MODE=false
NODE_ENV=production
```

`DEMO_MODE=false` should be used only after the database-backed content path is enabled. In Phase 1, the public pages use typed demo content even when the database is seeded.

Future phases add `AUTH_SECRET`, S3-compatible media variables and payment-provider secrets. Generate a strong auth secret with a cryptographically secure generator and keep it server-side.

## Reverse proxy and HTTPS

The app sets baseline security headers in `next.config.ts`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- A restrictive `Permissions-Policy`

The reverse proxy should additionally:

- Redirect HTTP to HTTPS.
- Enable HSTS only after HTTPS is verified for the domain and subdomains.
- Set sensible request-size limits.
- Apply rate limits to auth, submission, report and upload routes when those routes exist.
- Preserve the original host and protocol for metadata and callbacks.

A Content Security Policy should be added after the production asset and auth origins are known. Avoid adding a permissive policy merely to silence console warnings.

## Database migrations and backups

Development:

```bash
npx prisma migrate dev --name describe_change
```

Production:

```bash
npx prisma migrate deploy
```

Do not use `prisma migrate dev` in production. Take a backup before destructive migrations and test the rollback or forward-fix plan.

Recommended backup policy:

- Automated daily backups with point-in-time recovery where available.
- A separate retention policy for moderation and financial records.
- Regular restore drills.
- Encryption at rest and in transit.
- Documented deletion of expired backups in line with the privacy policy.

## Media storage

When media is enabled:

1. Keep the bucket private by default.
2. Upload through a server-authorised flow with size and MIME validation.
3. Re-encode images, strip EXIF and scan for malicious content.
4. Store metadata and licence attribution in `media_assets`.
5. Serve approved derivatives through a controlled public path or CDN.
6. Delete orphaned objects when records are permanently removed.

## Scaling notes

- Start with one app instance and managed PostgreSQL.
- Add instances behind a load balancer when CPU or latency requires it.
- Add database indexes based on measured queries; the schema already includes common access patterns.
- Add Redis only for measured caching, rate-limit or background-job needs.
- Move search to PostgreSQL full-text or a dedicated service when the typed in-memory index becomes insufficient.
- Keep game assets versioned and cacheable; avoid large third-party runtime dependencies.

## Smoke tests after deployment

Check:

- `/en` and at least one non-English locale.
- `/ur` for RTL layout.
- A country, decade, game, article, quiz and memory page.
- `/sitemap.xml` and `/robots.txt`.
- A quiz can be completed and stores only a local best score.
- Unknown routes render the branded 404 page.
- No secrets appear in page source or browser network responses.
- Security headers are present.

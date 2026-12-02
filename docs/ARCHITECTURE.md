# Architecture

## Goals and constraints

NostalgiaVerse must feel warm and playful while remaining safe for children, useful to adults and respectful of cultural variation. Phase 1 optimises for a working, inspectable foundation rather than a large incomplete code dump.

Key decisions:

1. **Next.js App Router and TypeScript** for one deployable web application.
2. **Locale-prefixed routes** (`/en`, `/bn`, `/ur`, …) with independent country content.
3. **Typed demo content in Phase 1** so the site works before a database is installed.
4. **PostgreSQL and Prisma** for the durable content, community and membership model.
5. **Original SVG illustrations and game designs** rather than copied assets or ROMs.
6. **Safety and privacy as architecture**, not a premium feature or a later patch.

## Runtime shape

```text
Browser
  ├─ Static/SSR pages from Next.js App Router
  ├─ Client interactions: navigation, theme, language, search forms, quiz player
  └─ Local storage: theme and quiz best scores only

Next.js server
  ├─ Locale layouts and metadata
  ├─ Typed Phase 1 content modules
  ├─ Search and quiz-scoring utilities
  └─ Prisma Client for database-backed phases

PostgreSQL
  ├─ Identity, roles and consent
  ├─ Countries, regions, languages and translations
  ├─ Games, articles, memories and quizzes
  └─ Plans, subscriptions, reports and audit logs

Future object storage
  └─ Original/licensed media binaries; PostgreSQL stores metadata only
```

## Route map

| Route | Purpose | Phase 1 state |
| --- | --- | --- |
| `/[locale]` | Homepage | Working |
| `/[locale]/countries` and `/[slug]` | Country explorer | Working |
| `/[locale]/decades`, `/[slug]`, `/era/[era]` | Decade explorer | Working |
| `/[locale]/games` and `/[slug]` | Game library and design briefs | Working; playable games Phase 2 |
| `/[locale]/library` and `/[slug]` | Editorial archive and articles | Working with typed content |
| `/[locale]/playground`, `/school-life`, `/childhood-objects`, `/traditional-games` | Filtered editorial collections | Working |
| `/[locale]/rivers-village` | River and village module | Working |
| `/[locale]/quizzes` and `/[slug]` | Quiz engine | Working, browser-local scores |
| `/[locale]/memory-wall` and `/[slug]` | Illustrative memory archive | Working; submissions Phase 4 |
| `/[locale]/search` | Cross-content search | Working |
| `/[locale]/community`, `/premium`, `/dashboard`, `/admin` | Architecture previews | Clearly labelled future phases |
| `/[locale]/roadmap` | Delivery checklist | Working |
| `/[locale]/privacy`, `/child-safety`, `/content-policy`, `/terms` | Trust and policy | Phase 1 statements |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Discovery | Working |

## Internationalisation

- Locales: `en`, `bn`, `hi`, `ur`, `es`, `zh-CN`.
- Dictionaries are merged over English so missing keys fall back safely.
- `localeMeta` controls `lang`, text direction and `Intl` locale.
- Urdu is RTL. Country and language are separate route/content concepts.
- Editorial entries currently have an English source record and a visible translation notice. Database translation tables exist for games, articles, memories, quizzes and countries.
- Future translated content should use separate records, not machine-translated slugs or unreviewed public text.

## Data model

The Prisma schema uses UUID primary keys, timestamps, foreign keys, indexes and enums. It includes:

- `User`, `UserPreference`, `Role`, `UserRole`, `Account`, `Session`, `VerificationToken`, `ConsentRecord`.
- `Language`, `Country`, `CountryTranslation`, `Region`, `Decade`.
- `Category`, `MediaAsset`.
- `Game`, `GameTranslation`, `GameCountry`, `GameDecade`, `GameSession`, `GameScore`.
- `Article`, `ArticleTranslation`, `Memory`, `MemoryTranslation`, `Comment`, `Reaction`, `Favourite`, `Collection`, `CollectionItem`.
- `Quiz`, `QuizTranslation`, `Question`, `Answer`, `QuizAttempt`.
- `Plan`, `PlanPrice`, `Subscription`, `Payment`.
- `Report`, `ModerationAction`, `AuditLog`.

Media binaries are intentionally excluded from database records. A `MediaAsset` stores bucket, object key, MIME type, dimensions, checksum, licence and attribution.

## Authentication and authorisation plan

Phase 5 should use an established Auth.js-compatible approach with secure HTTP-only cookies and server-side session checks. The schema includes Auth.js-style `Account`, `Session` and `VerificationToken` models plus a nullable `passwordHash` for credentials if that route is selected.

Required controls before enabling protected features:

- Password hashing with a maintained password-hashing library.
- Email verification and single-use, expiring password-reset tokens.
- Role checks on the server for every admin and moderation operation.
- CSRF protection where cookie-authenticated mutations require it.
- Rate limits for login, reset, reports, comments, uploads and submissions.
- Audit logs for privileged actions.
- Secure account deletion and retention workflows.

## Child-safety and moderation architecture

`src/lib/safety.ts` defines the initial policy:

- Child and teen profiles and memories default to private.
- No unrestricted private messages for children.
- Leaderboard participation is opt-in.
- Public memories require moderation and contributor terms.
- Uploads are limited to approved image types, size limits, metadata stripping and review.
- Report categories include child safety, dangerous activity and personal information.
- Child-safety reports have the shortest response target.

The moderation schema records reports, assignments, actions, notes and actor IDs. A future queue should separate urgent safety reports from general editorial review.

## Search

Phase 1 uses a deterministic in-memory index built from the typed content. It normalises Unicode, requires every meaningful query term to match and supports country, decade and content-type filters. This is appropriate for the demo size. A database-backed phase can move to PostgreSQL full-text search or a dedicated search service when content volume justifies it.

## Quiz engine

The quiz engine is pure TypeScript and independently testable. It supports multiple-choice questions, explanations, score calculation, result summaries and browser-local best scores. The Prisma schema supports database quizzes, daily quizzes and attempts when Phase 4 begins.

## Performance and accessibility

- Static generation for locale and content routes.
- Original inline SVG artwork avoids external image requests.
- Responsive layouts and touch targets.
- Skip link, semantic landmarks, visible focus, labels and ARIA live regions.
- `prefers-reduced-motion` support.
- Shape and text cues in addition to colour.
- No external font dependency; system font stacks keep the first load small.

## Deployment topology

A single Node.js container can serve the app. PostgreSQL should be managed separately with backups and private networking. Media should use private S3-compatible object storage with a controlled public delivery path. Redis is intentionally deferred until a measured need exists.

## Known limitations

- Phase 1 does not connect pages to PostgreSQL at runtime; the seed prepares the database for later phases.
- No real authentication, public submission, payment or admin mutation is enabled.
- Game design briefs are not playable game builds.
- Editorial translations are not yet complete; the UI falls back to English.
- Cultural entries require ongoing regional review and correction.
- Policy pages are architecture statements, not jurisdiction-specific legal advice.

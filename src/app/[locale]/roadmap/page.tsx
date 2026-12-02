import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { Breadcrumbs, PageHero } from "@/components/ui";
import { CheckIcon, ClockIcon, CompassIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Implementation roadmap",
  description: "The phased NostalgiaVerse implementation plan and current progress.",
};

const phases = [
  {
    phase: 1,
    title: "Foundation",
    status: "In progress",
    items: [
      "Next.js, TypeScript, Tailwind and Prisma foundation",
      "Original brand, responsive homepage and accessible navigation",
      "Six country explorers and six half-decade explorers",
      "Six-language interface framework with Urdu RTL support",
      "Search, editorial library, memory wall and playable quizzes",
      "PostgreSQL schema, seed data, tests and Windows documentation",
    ],
  },
  {
    phase: 2,
    title: "Games",
    status: "Designed",
    items: [
      "Pixel Garden Snake, Memory Tin and Starlight Brick Breaker",
      "Notebook Noughts & Crosses",
      "Pen Fight: Desk Legends with local and computer modes",
      "Marbles, lattu, hopscotch, carrom, lagori and gilli-danda-inspired games",
      "River Explorer, Boat Journey Puzzle, Village Life and fishing puzzle",
      "Touch controls, keyboard controls, sound settings and local high scores",
    ],
  },
  {
    phase: 3,
    title: "Nostalgia Library",
    status: "Planned",
    items: [
      "Database-backed editorial workflow and translated content records",
      "Media library with licence, attribution and upload validation",
      "Expanded country and regional collections",
      "Contributor submissions for editorial review",
      "Related games, memories and cultural collections",
      "Image optimisation, lazy loading and editorial SEO",
    ],
  },
  {
    phase: 4,
    title: "Quizzes and Community",
    status: "Planned",
    items: [
      "Database-backed reusable quiz engine and daily quiz scheduling",
      "Moderated memory submissions and contributor agreement",
      "Reactions, comments, favourites, reports and blocking",
      "Child-safe defaults and age-appropriate interaction limits",
      "Moderation queues, audit history and escalation",
      "Privacy-conscious leaderboards with explicit opt-in",
    ],
  },
  {
    phase: 5,
    title: "Accounts and Membership",
    status: "Planned",
    items: [
      "Secure registration, login, logout and password reset",
      "Profiles, preferences, favourites and history",
      "Role-based admin and moderation controls",
      "Premium entitlements and country/currency pricing",
      "Demo payment provider first; live payments only after testing",
      "Account export, deletion and retention workflows",
    ],
  },
  {
    phase: 6,
    title: "Production",
    status: "Planned",
    items: [
      "Security, accessibility and performance testing",
      "Cultural and legal review for launch countries",
      "Docker deployment, HTTPS and secure environment configuration",
      "Backups, monitoring and incident response",
      "Sitemap, structured data and multilingual metadata verification",
      "Operational runbooks and honest launch checklist",
    ],
  },
];

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title="Implementation roadmap"
        description="A module-by-module plan with honest status labels. Phase 1 is functional; later features are not presented as finished."
        kicker="Build in public, ship in phases"
        icon={<CompassIcon size={64} />}
        breadcrumbs={[{ label: "Roadmap" }]}
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-5">
          {phases.map((phase) => (
            <section key={phase.phase} className="retro-card-sm relative rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-lavender/25 font-pixel text-lg font-black">
                    {phase.phase}
                  </span>
                  <div>
                    <p className="font-pixel text-[0.65rem] font-black uppercase tracking-[0.14em] text-muted">
                      {dictionary.common.phase} {phase.phase}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-black tracking-tight">
                      {phase.title}
                    </h2>
                  </div>
                </div>
                <span
                  className={`chip ${
                    phase.status === "In progress"
                      ? "chip-accent"
                      : phase.status === "Designed"
                        ? "border-sage bg-sage/15 text-ink"
                        : ""
                  }`}
                >
                  {phase.status === "In progress" ? (
                    <ClockIcon size={13} />
                  ) : (
                    <CheckIcon size={13} />
                  )}
                  {phase.status}
                </span>
              </div>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { games, getCountry, getGame } from "@/content";
import {
  Breadcrumbs,
  InfoPill,
  PageHero,
  RelatedLinks,
  StatusBadge,
} from "@/components/ui";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  GamepadIcon,
  ShieldIcon,
  SparkIcon,
  TrophyIcon,
} from "@/components/icons";

function KeyboardIcon(props: { size?: number; className?: string }) {
  return (
    <svg
      width={props.size ?? 20}
      height={props.size ?? 20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={props.className}
      aria-hidden="true"
    >
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8" />
    </svg>
  );
}

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const game = getGame(slug);
  if (!game) return {};
  return {
    title: game.title,
    description: game.summary,
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const game = getGame(slug);
  if (!game) notFound();

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "how-to-play", label: dictionary.common.instructions },
    { id: "controls", label: dictionary.common.controls },
    { id: "difficulty", label: dictionary.common.difficulty },
    { id: "scoring", label: dictionary.common.scoring },
    { id: "accessibility", label: dictionary.common.accessibility },
    { id: "safety", label: dictionary.common.safetyNote },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={game.title}
        description={game.summary}
        kicker={`${game.family.replace("-", " ")} · ${dictionary.common.phase} ${game.phase}`}
        icon={<GamepadIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.games,
            href: localePath(locale, "/games"),
          },
          { label: game.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={game.status} dictionary={dictionary} />
          <InfoPill icon={<GamepadIcon size={13} />}>
            {game.modes.length} modes
          </InfoPill>
          {game.premium && (
            <InfoPill icon={<TrophyIcon size={13} />}>
              {dictionary.common.premium}
            </InfoPill>
          )}
        </div>
      </PageHero>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[220px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-muted">
              {dictionary.common.onThisPage}
            </p>
            <nav className="mt-4 grid gap-1" aria-label={dictionary.common.onThisPage}>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-xl border-s-2 border-line px-3 py-2 text-sm font-bold text-muted hover:border-orange hover:text-ink"
                >
                  {section.label}
                </a>
              ))}
            </nav>
            <Link
              href={localePath(locale, "/games")}
              className="mt-6 inline-flex items-center gap-2 text-sm font-black text-muted hover:text-ink"
            >
              <ArrowLeftIcon size={16} className="rtl-flip" />
              {dictionary.common.backHome}
            </Link>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border-2 border-line bg-card p-5">
              <p className="text-xs font-black uppercase tracking-widest text-muted">
                {dictionary.common.status}
              </p>
              <p className="mt-3 font-display text-xl font-black">
                {game.status === "design-ready"
                  ? dictionary.common.designReady
                  : game.status === "in-development"
                    ? dictionary.common.inDevelopment
                    : dictionary.common.published}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Scheduled for Phase {game.phase}. No fake play button is shown.
              </p>
            </div>
            <div className="rounded-3xl border-2 border-line bg-card p-5">
              <p className="text-xs font-black uppercase tracking-widest text-muted">
                {dictionary.nav.countries}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {game.countryCodes.map((code) => {
                  const countrySlugs = {
                    BD: "bangladesh",
                    IN: "india",
                    PK: "pakistan",
                    US: "united-states",
                    GB: "united-kingdom",
                    CN: "china",
                  } as const;
                  const country = getCountry(countrySlugs[code]);
                  return country ? (
                    <Link
                      key={code}
                      href={localePath(locale, `/countries/${country.slug}`)}
                      className="rounded-lg border border-line px-2 py-1 text-sm hover:border-ink"
                      title={country.name}
                    >
                      {country.flag}
                    </Link>
                  ) : null;
                })}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                Cultural inspiration and shared play patterns.
              </p>
            </div>
            <div className="rounded-3xl border-2 border-line bg-card p-5">
              <p className="text-xs font-black uppercase tracking-widest text-muted">
                {dictionary.nav.decades}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {game.decadeSlugs.map((decade) => (
                  <Link
                    key={decade}
                    href={localePath(locale, `/decades/${decade}`)}
                    className="rounded-lg border border-line px-2 py-1 text-[0.65rem] font-bold text-muted hover:border-ink hover:text-ink"
                  >
                    {decade.replace("-", "–")}
                  </Link>
                ))}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                Explore the wider cultural context.
              </p>
            </div>
          </div>

          <section id="overview" className="mt-12 scroll-mt-28">
            <p className="section-kicker">Game design brief</p>
            <h2 className="mt-4 font-display text-3xl font-black tracking-tight">
              The memory behind the mechanics
            </h2>
            <p className="prose-nostalgia mt-5">{game.inspiration}</p>
            <div className="mt-6 rounded-3xl border-2 border-ink bg-orange/10 p-5 sm:p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-black">
                <TrophyIcon size={22} className="text-orange" />
                Objective
              </h3>
              <p className="mt-3 leading-7 text-muted">{game.objective}</p>
            </div>
          </section>

          <section id="how-to-play" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.instructions}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {["Choose a mode", "Read the desk or board", "Play, pause and rematch"].map(
                (step, index) => (
                  <div key={step} className="rounded-3xl border-2 border-line bg-card p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-lavender/25 font-pixel text-sm font-black">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 font-extrabold">{step}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {index === 0
                        ? game.modes.join(", ") + "."
                        : index === 1
                          ? "A short interactive tutorial will explain the objective before the first scored round."
                          : "Start, pause, restart and completion controls will remain visible on desktop and mobile."}
                    </p>
                  </div>
                ),
              )}
            </div>
          </section>

          <section id="controls" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.controls}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border-2 border-ink bg-card p-5">
                <KeyboardIcon size={26} className="text-orange" />
                <h3 className="mt-4 font-display text-xl font-black">
                  {dictionary.common.keyboard}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {game.controls.keyboard}
                </p>
              </div>
              <div className="rounded-3xl border-2 border-ink bg-card p-5">
                <CompassIcon size={26} className="text-sky" />
                <h3 className="mt-4 font-display text-xl font-black">
                  {dictionary.common.touch}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {game.controls.touch}
                </p>
              </div>
            </div>
          </section>

          <section id="difficulty" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.difficulty}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {game.difficulty.map((item, index) => (
                <div key={item} className="rounded-3xl border-2 border-line bg-card p-5">
                  <span className="chip chip-accent">
                    {index === 0
                      ? dictionary.common.easy
                      : index === 1
                        ? dictionary.common.medium
                        : dictionary.common.hard}
                  </span>
                  <p className="mt-4 text-sm leading-6 text-muted">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="scoring" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.scoring}
            </h2>
            <div className="mt-5 rounded-3xl border-2 border-ink bg-lavender/15 p-5 sm:p-6">
              <TrophyIcon size={27} className="text-orange" />
              <p className="mt-4 leading-7 text-muted">{game.scoring}</p>
            </div>
          </section>

          <section id="accessibility" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.accessibility}
            </h2>
            <div className="mt-5 rounded-3xl border-2 border-line bg-card p-5 sm:p-6">
              <CheckIcon size={27} className="text-sage" />
              <p className="mt-4 leading-7 text-muted">{game.accessibility}</p>
            </div>
          </section>

          <section id="safety" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-black tracking-tight">
              {dictionary.common.safetyNote}
            </h2>
            <div className="mt-5 flex items-start gap-4 rounded-3xl border-2 border-ink bg-sage/15 p-5 sm:p-6">
              <ShieldIcon size={30} className="shrink-0 text-sage" />
              <p className="leading-7 text-muted">{game.safety}</p>
            </div>
          </section>

          <RelatedLinks
            title={dictionary.common.relatedGames}
            links={games
              .filter(
                (candidate) =>
                  candidate.slug !== game.slug &&
                  candidate.family === game.family,
              )
              .slice(0, 4)
              .map((candidate) => ({
                href: localePath(locale, `/games/${candidate.slug}`),
                label: candidate.title,
                meta: candidate.family.replace("-", " "),
              }))}
          />
        </div>
      </div>
    </>
  );
}
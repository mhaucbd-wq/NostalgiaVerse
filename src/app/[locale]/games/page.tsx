import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { gameFamilies, games } from "@/content";
import { Breadcrumbs, GameCard, PageHero } from "@/components/ui";
import { GamepadIcon, ShieldIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.gamesTitle,
    description: dictionary.pages.gamesDescription,
  };
}

export default async function GamesPage({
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
        title={dictionary.pages.gamesTitle}
        description={dictionary.pages.gamesDescription}
        kicker={`${games.length} ${dictionary.common.originalImplementation.toLowerCase()}`}
        icon={<GamepadIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.games }]}
      >
        <div className="flex flex-wrap gap-2">
          {gameFamilies.map((family) => (
            <a
              key={family.slug}
              href={`#${family.slug}`}
              className="chip border-[#675079] bg-[#2b1e41] text-[#c9bed5] hover:border-lavender"
            >
              {family.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-12 flex items-start gap-4 rounded-3xl border-2 border-ink bg-sage/15 p-5 sm:p-6">
          <ShieldIcon size={28} className="mt-0.5 shrink-0 text-sage" />
          <div>
            <h2 className="font-display text-xl font-black">
              Designed before development, honestly labelled
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-muted">
              These are complete game design briefs, not fake playable buttons. Each
              title has documented rules, controls, scoring, difficulty,
              accessibility and safety requirements. Playable builds begin in Phase 2
              and will be marked as playable only after testing.
            </p>
          </div>
        </div>

        {gameFamilies.map((family) => {
          const familyGames = games.filter((game) => game.family === family.slug);
          if (familyGames.length === 0) return null;
          return (
            <section key={family.slug} id={family.slug} className="mb-16 scroll-mt-28">
              <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="section-kicker">{family.slug.replace("-", " ")}</p>
                  <h2 className="mt-3 font-display text-3xl font-black tracking-[-0.04em]">
                    {family.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {family.description}
                  </p>
                </div>
                <span className="chip">{familyGames.length}</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {familyGames.map((game) => (
                  <GameCard
                    key={game.slug}
                    game={game}
                    locale={locale}
                    dictionary={dictionary}
                  />
                ))}
              </div>
            </section>
          );
        })}

        <div className="rounded-3xl border-2 border-ink bg-night p-6 text-[#f8efdb] sm:p-8">
          <p className="font-pixel text-xs font-black uppercase tracking-[0.15em] text-orange">
            {dictionary.common.phase} 2
          </p>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight">
            The first playable collection
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-[#c9bed5]">
            Pixel Garden Snake, Memory Tin, Starlight Brick Breaker, Notebook Noughts
            & Crosses and Pen Fight: Desk Legends are the first five scheduled for
            implementation, followed by the traditional and river-themed collection.
          </p>
          <Link
            href={localePath(locale, "/roadmap")}
            className="mt-6 inline-flex items-center gap-2 text-sm font-black text-orange hover:underline"
          >
            View implementation roadmap <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export function generateStaticParams() {
  return [];
}
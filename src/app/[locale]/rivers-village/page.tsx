import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { articles, games, memories } from "@/content";
import {
  ArticleCard,
  Breadcrumbs,
  GameCard,
  MemoryCard,
  PageHero,
  SectionHeader,
} from "@/components/ui";
import { RiverIllustration } from "@/components/illustrations";
import {
  ArrowRightIcon,
  CompassIcon,
  RiverIcon,
  ShieldIcon,
} from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.riversTitle,
    description: dictionary.pages.riversDescription,
  };
}

export default async function RiversVillagePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const waterGames = games.filter(
    (game) => game.family === "river-village" || game.family === "simulation",
  );
  const waterArticles = articles.filter(
    (article) =>
      article.category === "River and pond memories" ||
      article.category === "Village childhood",
  );
  const waterMemories = memories.filter(
    (memory) =>
      memory.category === "River and pond memories" ||
      memory.category === "Paper games" ||
      memory.category === "Family traditions",
  );

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={dictionary.pages.riversTitle}
        description={dictionary.pages.riversDescription}
        kicker={dictionary.home.riversBadge}
        icon={<RiverIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.riversVillage }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <RiverIllustration className="rounded-[2rem] border-2 border-ink shadow-retro" />
          <div>
            <p className="section-kicker">A living cultural archive</p>
            <h2 className="section-title mt-5">The river is a landscape, a livelihood and a memory.</h2>
            <p className="section-copy mt-5">
              This module preserves stories of ponds, riverbanks, boats, monsoon
              seasons, village paths and family outings. It also supports river and
              lake cultures beyond South Asia. Every story is context, not a
              recommendation to enter water or repeat a risky childhood activity.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Village ponds and riverbanks",
                "Traditional boats and journeys",
                "Monsoon and rural landscapes",
                "Fishing and market memories",
                "Family outings and village bridges",
                "Environmental and ecosystem knowledge",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-bold">
                  <span className="h-2 w-2 shrink-0 bg-sage shadow-[2px_2px_0_var(--orange)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-start gap-4 rounded-3xl border-2 border-ink bg-orange/10 p-5 sm:p-6">
          <ShieldIcon size={30} className="mt-0.5 shrink-0 text-orange" />
          <div>
            <h2 className="font-display text-xl font-black">
              {dictionary.common.safetyNote}
            </h2>
            <p className="mt-2 max-w-5xl text-sm leading-7 text-muted">
              Personal stories may describe risky experiences from the past. They
              must not become tutorials, dares, competitions or instructions for
              jumping into unknown water. NostalgiaVerse does not ask users to visit
              precise locations, enter rivers or ponds, or recreate dangerous
              activities. The interactive alternatives below are fictional,
              screen-based and non-hazardous.
            </p>
          </div>
        </div>

        <section className="mt-16">
          <SectionHeader
            kicker="Safe interactive alternatives"
            title="Gentle games, fictional places"
            description="Explore a river atlas, solve a ferry-route puzzle, sort a fictional catch or tend a village garden. No real-world water entry is ever required."
            href={localePath(locale, "/games")}
            linkLabel={dictionary.common.viewAll}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {waterGames.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                locale={locale}
                dictionary={dictionary}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.nav.library}
            title="River, pond and village stories"
            description="Original editorial entries and illustrative memories with clear labels, broad regional context and no precise private locations."
            href={localePath(locale, "/library?category=River%20and%20pond%20memories")}
            linkLabel={dictionary.common.viewAll}
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {waterArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                locale={locale}
                dictionary={dictionary}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.nav.memoryWall}
            title="Fragments from the water’s edge"
            description="Illustrative demo memories, not real user submissions."
            href={localePath(locale, "/memory-wall")}
            linkLabel={dictionary.common.viewAll}
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {waterMemories.map((memory) => (
              <MemoryCard key={memory.slug} memory={memory} locale={locale} />
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border-2 border-ink bg-night p-6 text-[#f8efdb] sm:p-9">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="section-kicker text-[#c9bed5]">Water Safety Quiz</p>
              <h2 className="mt-4 font-display text-3xl font-black tracking-tight">
                Learn to recognise hazards, not to take risks.
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-[#c9bed5]">
                The river and village knowledge quiz covers ecosystems, historical
                context, privacy and the difference between a personal memory and a
                recommendation.
              </p>
            </div>
            <Link
              href={localePath(locale, "/quizzes/rivers-and-village-knowledge")}
              className="retro-button border-[#f8efdb] bg-[#f8efdb] text-[#171225]"
            >
              {dictionary.common.startQuiz}
              <ArrowRightIcon size={18} className="rtl-flip" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

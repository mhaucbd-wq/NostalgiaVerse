import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import {
  articles,
  countries,
  decadeGroups,
  decades,
  games,
  memories,
  quizzes,
} from "@/content";
import {
  ArticleCard,
  Breadcrumbs,
  GameCard,
  MemoryCard,
  PageHero,
  QuizCard,
  SectionHeader,
} from "@/components/ui";
import {
  ArrowRightIcon,
  ClockIcon,
  GlobeIcon,
} from "@/components/icons";

export function generateStaticParams() {
  return decadeGroups.map((group) => ({ era: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; era: string }>;
}): Promise<Metadata> {
  const { locale, era } = await params;
  if (!isLocale(locale)) return {};
  const group = decadeGroups.find((item) => item.slug === era);
  if (!group) return {};
  const groupDecades = decades.filter((decade) =>
    group.decadeSlugs.includes(decade.slug),
  );
  return {
    title: `${group.label} childhood, games and memories`,
    description: `Explore ${group.label} childhood through ${groupDecades
      .map((decade) => decade.label)
      .join(" and ")}: games, school life, technology, toys and cultural memories.`,
  };
}

export default async function DecadeEraPage({
  params,
}: {
  params: Promise<{ locale: string; era: string }>;
}) {
  const { locale: rawLocale, era } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const group = decadeGroups.find((item) => item.slug === era);
  if (!group) notFound();

  const groupDecades = decades.filter((decade) =>
    group.decadeSlugs.includes(decade.slug),
  );
  const groupArticles = articles.filter((article) =>
    group.decadeSlugs.includes(article.decadeSlug),
  );
  const groupGames = games.filter((game) =>
    game.decadeSlugs.some((decade) => group.decadeSlugs.includes(decade)),
  );
  const groupMemories = memories.filter((memory) =>
    group.decadeSlugs.includes(memory.decadeSlug),
  );
  const groupQuizzes = quizzes.filter(
    (quiz) => quiz.decadeSlug && group.decadeSlugs.includes(quiz.decadeSlug),
  );

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={`The ${group.label}`}
        description={`Two half-decades, countless childhoods. Explore the games, school rituals, technology and everyday culture of ${group.decadeSlugs
          .map((slug) => slug.replace("-", "–"))
          .join(" and ")}.`}
        kicker={dictionary.nav.decades}
        icon={<ClockIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.decades,
            href: localePath(locale, "/decades"),
          },
          { label: group.label },
        ]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {groupDecades.map((decade) => (
            <Link
              key={decade.slug}
              href={localePath(locale, `/decades/${decade.slug}`)}
              className="retro-card-sm card-link group rounded-[2rem] p-6 sm:p-8"
            >
              <span className="chip chip-accent">{decade.label}</span>
              <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.04em]">
                {decade.label}
              </h2>
              <p className="mt-4 leading-7 text-muted">{decade.summary}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-black">
                {dictionary.common.explore}
                <ArrowRightIcon
                  size={17}
                  className="transition-transform group-hover:translate-x-1 rtl-flip"
                />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.nav.countries}
            title={`Where were you in the ${group.label}?`}
            description="The same years could feel very different across countries, regions, languages and families."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {countries.map((country) => (
              <Link
                key={country.code}
                href={localePath(locale, `/countries/${country.slug}`)}
                className="rounded-2xl border-2 border-line bg-card p-4 text-center transition-colors hover:border-ink"
              >
                <span className="text-3xl">{country.flag}</span>
                <span className="mt-2 block text-sm font-extrabold">
                  {country.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {groupGames.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.games}
              title={`${group.label} game shelf`}
              description="Original game designs connected to the period through technology, play patterns or cultural inspiration."
              href={localePath(locale, "/games")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {groupGames.slice(0, 6).map((game) => (
                <GameCard
                  key={game.slug}
                  game={game}
                  locale={locale}
                  dictionary={dictionary}
                />
              ))}
            </div>
          </section>
        )}

        {groupArticles.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.library}
              title={`Stories from the ${group.label}`}
              href={localePath(locale, "/library")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {groupArticles.slice(0, 6).map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  locale={locale}
                  dictionary={dictionary}
                />
              ))}
            </div>
          </section>
        )}

        {groupMemories.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.memoryWall}
              title={`${group.label} memory fragments`}
              description="Illustrative demo memories, not real user submissions."
              href={localePath(locale, "/memory-wall")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {groupMemories.slice(0, 6).map((memory) => (
                <MemoryCard key={memory.slug} memory={memory} locale={locale} />
              ))}
            </div>
          </section>
        )}

        {groupQuizzes.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.quizzes}
              title={`${group.label} quizzes`}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {groupQuizzes.map((quiz) => (
                <QuizCard
                  key={quiz.slug}
                  quiz={quiz}
                  locale={locale}
                  dictionary={dictionary}
                />
              ))}
            </div>
          </section>
        )}

        <div className="mt-16 rounded-3xl border-2 border-ink bg-plum p-6 text-[#f8efdb] sm:p-8">
          <GlobeIcon size={28} className="text-lavender" />
          <h2 className="mt-4 font-display text-2xl font-black">
            Nostalgia is not one timeline
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#c9bed5]">
            A technology or fashion associated with the {group.label} in one country
            may have arrived earlier, later or not at all in another. These pages
            connect broad cultural context with personal memories rather than
            declaring a single universal childhood.
          </p>
        </div>
      </div>
    </>
  );
}

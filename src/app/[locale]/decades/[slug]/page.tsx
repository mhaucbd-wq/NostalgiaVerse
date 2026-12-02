import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import {
  articles,
  countries,
  decades,
  games,
  getArticlesByDecade,
  getCountry,
  getDecade,
  getGamesByDecade,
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
  BookIcon,
  ClockIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  SparkIcon,
} from "@/components/icons";

export function generateStaticParams() {
  return decades.map((decade) => ({ slug: decade.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const decade = getDecade(slug);
  if (!decade) return {};
  return {
    title: `${decade.label} childhood and play`,
    description: decade.summary,
  };
}

export default async function DecadeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const decade = getDecade(slug);
  if (!decade) notFound();

  const decadeArticles = getArticlesByDecade(decade.slug);
  const decadeGames = getGamesByDecade(decade.slug);
  const decadeMemories = memories.filter(
    (memory) => memory.decadeSlug === decade.slug,
  );
  const decadeQuizzes = quizzes.filter(
    (quiz) => quiz.decadeSlug === decade.slug,
  );

  const themes = [
    { title: "Technology", text: decade.technology, icon: SparkIcon },
    { title: "Play", text: decade.play, icon: GamepadIcon },
    { title: "School", text: decade.school, icon: BookIcon },
    { title: "Culture", text: decade.culture, icon: GlobeIcon },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={decade.label}
        description={decade.summary}
        kicker={dictionary.nav.decades}
        icon={<ClockIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.decades,
            href: localePath(locale, "/decades"),
          },
          { label: decade.label },
        ]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <section key={theme.title} className="retro-card-sm rounded-3xl p-5">
                <Icon size={25} className="text-orange" />
                <h2 className="mt-4 font-display text-xl font-black">{theme.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{theme.text}</p>
              </section>
            );
          })}
        </div>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.nav.countries}
            title={`Explore ${decade.label} by country`}
            description="The same years could feel very different depending on where and how you grew up."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {countries.map((country) => (
              <Link
                key={country.code}
                href={localePath(locale, `/countries/${country.slug}`)}
                className="group rounded-2xl border-2 border-line bg-card p-4 text-center transition-colors hover:border-ink"
              >
                <span className="text-3xl">{country.flag}</span>
                <span className="mt-2 block text-sm font-extrabold">{country.name}</span>
                <ArrowRightIcon
                  size={15} className="mx-auto mt-3 transition-transform group-hover:translate-x-1 rtl-flip" />
              </Link>
            ))}
          </div>
        </section>

        {decadeGames.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.games}
              title={`${decade.label} game shelf`}
              description="Games connected to this period through their cultural inspiration, technology or play patterns."
              href={localePath(locale, "/games")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {decadeGames.slice(0, 6).map((game) => (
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

        {decadeArticles.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.library}
              title={`Stories from ${decade.label}`}
              href={localePath(locale, `/library?decade=${decade.slug}`)}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {decadeArticles.map((article) => (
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

        {decadeMemories.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.memoryWall}
              title={`${decade.label} memory fragments`}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {decadeMemories.map((memory) => (
                <MemoryCard key={memory.slug} memory={memory} locale={locale} />
              ))}
            </div>
          </section>
        )}

        {decadeQuizzes.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.quizzes}
              title={`Test your ${decade.label} memory`}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {decadeQuizzes.map((quiz) => (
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
      </div>
    </>
  );
}
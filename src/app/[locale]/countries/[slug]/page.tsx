import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import {
  articles,
  countries,
  games,
  getArticlesByCountry,
  getCountry,
  getGamesByCountry,
  getMemoriesByCountry,
  memories,
  quizzes,
} from "@/content";
import {
  ArticleCard,
  Breadcrumbs,
  GameCard,
  InfoPill,
  MemoryCard,
  PageHero,
  QuizCard,
  SectionHeader,
} from "@/components/ui";
import { CountryPattern } from "@/components/illustrations";
import {
  ArrowRightIcon,
  BookIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  MapPinIcon,
  RiverIcon,
  ShieldIcon,
  SparkIcon,
} from "@/components/icons";

export function generateStaticParams() {
  return countries.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const country = getCountry(slug);
  if (!country) return {};
  return {
    title: `${country.name} childhood memories`,
    description: country.summary,
    openGraph: {
      title: `${country.name} · NostalgiaVerse`,
      description: country.tagline,
    },
  };
}

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const country = getCountry(slug);
  if (!country) notFound();

  const countryArticles = getArticlesByCountry(country.code);
  const countryGames = getGamesByCountry(country.code);
  const countryMemories = getMemoriesByCountry(country.code);
  const countryQuizzes = quizzes.filter(
    (quiz) => quiz.countryCode === country.code,
  );
  const relatedDecades = Array.from(
    new Set(
      country.highlights.flatMap((highlight) => highlight.decadeSlugs),
    ),
  ).sort();

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={`${country.flag} ${country.name}`}
        description={country.tagline}
        kicker={country.nativeName}
        icon={<GlobeIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.countries,
            href: localePath(locale, "/countries"),
          },
          { label: country.name },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <InfoPill icon={<MapPinIcon size={13} />}>
            {country.regions.length} {dictionary.common.region.toLowerCase()}
          </InfoPill>
          <InfoPill icon={<SparkIcon size={13} />}>
            {country.highlights.length} {dictionary.common.category.toLowerCase()}
          </InfoPill>
          <InfoPill icon={<BookIcon size={13} />}>
            {countryArticles.length} {dictionary.nav.library.toLowerCase()}
          </InfoPill>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="section-kicker">{dictionary.common.culturalReview}</p>
            <h2 className="section-title mt-5">{country.summary}</h2>
            <p className="section-copy mt-5">{country.culturalNote}</p>
          </div>
          <div className="overflow-hidden rounded-3xl border-2 border-ink shadow-retro">
            <CountryPattern code={country.code} />
          </div>
        </div>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.common.region}
            title={`Many ${country.name}s, many childhoods`}
            description="A region is broad context, not a precise location. Contributors can add more specific cultural context without publishing private addresses or identifiable information about children."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {country.regions.map((region) => (
              <div key={region.slug} className="rounded-3xl border-2 border-line bg-card p-5">
                <MapPinIcon size={21} className="text-orange" />
                <h3 className="mt-3 font-display text-xl font-black">{region.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{region.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader
            kicker={dictionary.nav.traditionalGames}
            title="Games, rituals and everyday treasures"
            description="Editorial starting points for the country archive. Each item can be expanded with regional variants and reviewed translations."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {country.highlights.map((item) => (
              <article key={item.title} className="retro-card-sm rounded-3xl p-5">
                <span className="chip chip-accent">{item.category}</span>
                <h3 className="mt-4 font-display text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.decadeSlugs.map((decade) => (
                    <Link
                      key={decade}
                      href={localePath(locale, `/decades/${decade}`)}
                      className="rounded-lg border border-line px-2 py-1 text-[0.65rem] font-bold text-muted hover:border-ink hover:text-ink"
                    >
                      {decade.replace("-", "–")}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {countryGames.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.games}
              title={`Play ${country.name}`}
              description="Original digital interpretations and globally shared arcade formats. Game designs are complete; playable builds arrive in Phase 2."
              href={localePath(locale, "/games")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countryGames.slice(0, 6).map((game) => (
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

        {countryArticles.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.library}
              title={`Stories from ${country.name}`}
              description="Original editorial entries with country, region, decade, category and contributor attribution."
              href={localePath(locale, `/library?country=${country.code}`)}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {countryArticles.slice(0, 6).map((article) => (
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

        {countryMemories.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.memoryWall}
              title="Small memories, specific places"
              description="These demo entries are illustrative composites, not real user posts. They show how personal memories will be presented after moderation."
              href={localePath(locale, "/memory-wall")}
              linkLabel={dictionary.common.viewAll}
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {countryMemories.map((memory) => (
                <MemoryCard key={memory.slug} memory={memory} locale={locale} />
              ))}
            </div>
          </section>
        )}

        {countryQuizzes.length > 0 && (
          <section className="mt-16">
            <SectionHeader
              kicker={dictionary.nav.quizzes}
              title={`${country.name} quizzes`}
              description="Play a short quiz and learn the story behind every answer."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {countryQuizzes.map((quiz) => (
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

        <section className="mt-16 rounded-3xl border-2 border-ink bg-night p-6 text-[#f8efdb] sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <ShieldIcon size={38} className="shrink-0 text-sage" />
            <div>
              <h2 className="font-display text-2xl font-black">Help make this archive more accurate</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#c9bed5]">
                Community submissions open in Phase 4. Every public memory will be
                reviewed for privacy, copyright, cultural context and safety before
                publication. Contributors retain ownership and grant a clear display
                licence.
              </p>
            </div>
            <span className="chip shrink-0 border-[#675079] bg-[#2b1e41] text-[#c9bed5]">
              Phase 4
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
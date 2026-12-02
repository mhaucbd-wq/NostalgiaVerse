import Link from "next/link";
import type { ReactNode } from "react";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import type { Article, Memory } from "@/content/types";
import {
  articles,
  getArticle,
  getCountry,
  getCountryByCode,
  getDecade,
  getGame,
  getMemory,
} from "@/content";
import {
  ArticleCard,
  Breadcrumbs,
  InfoPill,
  MemoryCard,
  PageHero,
  RelatedLinks,
} from "./ui";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookIcon,
  ClockIcon,
  CompassIcon,
  GlobeIcon,
  MapPinIcon,
  ShieldIcon,
} from "./icons";

export type CollectionKind = "library" | "playground" | "school" | "objects" | "traditional";

const collectionConfig: Record<
  CollectionKind,
  {
    path: string;
    categories: string[];
    kicker: string;
    title: (dictionary: Awaited<ReturnType<typeof getDictionary>>) => string;
    description: (dictionary: Awaited<ReturnType<typeof getDictionary>>) => string;
    icon: ReactNode;
  }
> = {
  library: {
    path: "/library",
    categories: [],
    kicker: "The editorial archive",
    title: (d) => d.pages.libraryTitle,
    description: (d) => d.pages.libraryDescription,
    icon: <BookIcon size={64} />,
  },
  playground: {
    path: "/playground",
    categories: ["Playground activities", "Traditional games", "Street games", "Paper games"],
    kicker: "Courtyards, pavements and playing fields",
    title: (d) => d.pages.playgroundTitle,
    description: (d) => d.pages.playgroundDescription,
    icon: <CompassIcon size={64} />,
  },
  school: {
    path: "/school-life",
    categories: ["School life", "School stationery", "School lunch", "Paper games"],
    kicker: "Desks, lunch breaks and friendships",
    title: (d) => d.pages.schoolTitle,
    description: (d) => d.pages.schoolDescription,
    icon: <BookIcon size={64} />,
  },
  objects: {
    path: "/childhood-objects",
    categories: ["School stationery", "Childhood toys", "Old technology", "Childhood collections"],
    kicker: "Small things, enormous meanings",
    title: (d) => d.nav.objects,
    description: () =>
      "Toys, stationery, lunchboxes, old technology and the objects that turned ordinary routines into lasting memories.",
    icon: <CompassIcon size={64} />,
  },
  traditional: {
    path: "/traditional-games",
    categories: ["Traditional games", "Playground activities", "Street games"],
    kicker: "Local rules, shared joy",
    title: (d) => d.nav.traditionalGames,
    description: (d) => d.home.traditionalDescription,
    icon: <GlobeIcon size={64} />,
  },
};

export async function CollectionLandingPage({
  locale: rawLocale,
  kind,
  searchParams,
}: {
  locale: string;
  kind: CollectionKind;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const config = collectionConfig[kind];
  const params = (await searchParams) ?? {};
  const selectedCountry = typeof params.country === "string" ? params.country : "";
  const selectedDecade = typeof params.decade === "string" ? params.decade : "";
  const selectedCategory = typeof params.category === "string" ? params.category : "";
  const selectedCollection = typeof params.collection === "string" ? params.collection : "";

  const collectionArticleSlugs =
    selectedCollection === "the-pencil-box"
      ? ["school-desk-pencil-box", "school-lunch-trade", "exercise-book-games"]
      : selectedCollection === "courtyard-championships"
        ? ["kanamachi-courtyard", "gully-cricket-house-rules", "lagori-seven-stones"]
        : selectedCollection === "taste-of-after-school"
          ? ["school-lunch-trade", "monsoon-pitha-evenings", "after-school-snacks"]
          : selectedCollection === "river-and-rain"
            ? ["monsoon-river-memory", "village-pond-evenings", "boat-market-morning"]
            : null;

  let filtered = articles;
  if (config.categories.length > 0) {
    filtered = filtered.filter((article) =>
      config.categories.some(
        (category) => category.toLowerCase() === article.category.toLowerCase(),
      ),
    );
  }
  if (collectionArticleSlugs) {
    filtered = filtered.filter((article) => collectionArticleSlugs.includes(article.slug));
  }
  if (selectedCountry) {
    filtered = filtered.filter((article) => article.countryCode === selectedCountry);
  }
  if (selectedDecade) {
    filtered = filtered.filter((article) => article.decadeSlug === selectedDecade);
  }
  if (selectedCategory) {
    filtered = filtered.filter(
      (article) => article.category.toLowerCase() === selectedCategory.toLowerCase(),
    );
  }

  const availableCategories = Array.from(
    new Set(
      articles
        .filter(
          (article) =>
            config.categories.length === 0 ||
            config.categories.some(
              (category) => category.toLowerCase() === article.category.toLowerCase(),
            ),
        )
        .map((article) => article.category),
    ),
  ).sort();

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={config.title(dictionary)}
        description={config.description(dictionary)}
        kicker={config.kicker}
        icon={config.icon}
        breadcrumbs={[{ label: config.title(dictionary) }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <form
          method="get"
          className="retro-card-sm grid gap-4 rounded-3xl p-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]"
          aria-label={`${config.title(dictionary)} filters`}
        >
          <label className="grid gap-2 text-xs font-black uppercase tracking-wider text-muted">
            {dictionary.common.country}
            <select
              name="country"
              defaultValue={selectedCountry}
              className="rounded-xl border-2 border-line bg-paper px-3 py-2.5 text-sm font-bold normal-case tracking-normal text-ink"
            >
              <option value="">{dictionary.common.allCountries}</option>
              {["BD", "IN", "PK", "US", "GB", "CN"].map((code) => {
                const country = getCountryByCode(code);
                return (
                  <option key={code} value={code}>
                    {country?.flag} {country?.name}
                  </option>
                );
              })}
            </select>
          </label>
          <label className="grid gap-2 text-xs font-black uppercase tracking-wider text-muted">
            {dictionary.common.decade}
            <select
              name="decade"
              defaultValue={selectedDecade}
              className="rounded-xl border-2 border-line bg-paper px-3 py-2.5 text-sm font-bold normal-case tracking-normal text-ink"
            >
              <option value="">{dictionary.common.allDecades}</option>
              {["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"].map(
                (decade) => (
                  <option key={decade} value={decade}>
                    {decade.replace("-", "–")}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="grid gap-2 text-xs font-black uppercase tracking-wider text-muted">
            {dictionary.common.category}
            <select
              name="category"
              defaultValue={selectedCategory}
              className="rounded-xl border-2 border-line bg-paper px-3 py-2.5 text-sm font-bold normal-case tracking-normal text-ink"
            >
              <option value="">{dictionary.common.allCategories}</option>
              {availableCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end gap-2">
            <button type="submit" className="retro-button flex-1 xl:flex-none">
              {dictionary.common.search}
            </button>
            <Link
              href={localePath(locale, config.path)}
              className="retro-button retro-button-secondary px-3"
              aria-label="Clear filters"
            >
              ×
            </Link>
          </div>
        </form>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-muted" aria-live="polite">
            {filtered.length} {dictionary.common.results.toLowerCase()}
          </p>
          {selectedCollection && (
            <span className="chip chip-accent">{selectedCollection.replace(/-/g, " ")}</span>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                locale={locale}
                dictionary={dictionary}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border-2 border-dashed border-line bg-card p-10 text-center">
            <CompassIcon size={36} className="mx-auto text-muted" />
            <h2 className="mt-4 font-display text-2xl font-black">
              {dictionary.common.noResults}
            </h2>
            <p className="mt-2 text-muted">{dictionary.common.noResultsHint}</p>
            <Link href={localePath(locale, config.path)} className="retro-button retro-button-secondary mt-6">
              {dictionary.common.viewAll}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export async function ArticleDetailPage({
  locale: rawLocale,
  slug,
}: {
  locale: string;
  slug: string;
}) {
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const article = getArticle(slug);
  if (!article) return null;
  const country = getCountryByCode(article.countryCode);
  const decade = getDecade(article.decadeSlug);

  const relatedArticles = article.relatedArticleSlugs
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((item): item is Article => Boolean(item));
  const relatedGames = article.relatedGameSlugs
    .map((gameSlug) => getGame(gameSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={article.title}
        description={article.excerpt}
        kicker={article.category}
        icon={<BookIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.library,
            href: localePath(locale, "/library"),
          },
          { label: article.title },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <InfoPill icon={<MapPinIcon size={13} />}>
            {country?.flag} {country?.name}
            {article.region ? ` · ${article.region}` : ""}
          </InfoPill>
          <InfoPill icon={<ClockIcon size={13} />}>
            {decade?.label}
          </InfoPill>
          <InfoPill icon={<BookIcon size={13} />}>
            {article.readingMinutes} {dictionary.common.minuteRead}
          </InfoPill>
        </div>
      </PageHero>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 rounded-2xl border-s-4 border-lavender bg-lavender/10 p-4 text-sm leading-6 text-muted">
          {dictionary.common.translationNotice}
        </div>
        <div className="prose-nostalgia">
          {article.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <footer className="mt-10 border-y-2 border-line py-6">
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-muted">
                Contributor
              </p>
              <p className="mt-2 font-extrabold">{article.contributor}</p>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-muted">
                {dictionary.common.status}
              </p>
              <p className="mt-2 font-extrabold">
                {dictionary.common.published} · {article.language.toUpperCase()}
              </p>
            </div>
          </div>
          <p className="mt-5 text-xs leading-6 text-muted">{article.licensing}</p>
        </footer>

        <RelatedLinks
          title={dictionary.common.relatedGames}
          links={relatedGames.map((game) => ({
            href: localePath(locale, `/games/${game.slug}`),
            label: game.title,
            meta: `${dictionary.common.phase} ${game.phase} · ${game.status.replace("-", " ")}`,
          }))}
        />
        <RelatedLinks
          title={dictionary.common.relatedMemories}
          links={relatedArticles.map((related) => ({
            href: localePath(locale, `/library/${related.slug}`),
            label: related.title,
            meta: `${related.category} · ${related.readingMinutes} ${dictionary.common.minuteRead}`,
          }))}
        />

        <div className="mt-10 rounded-3xl border-2 border-ink bg-sage/15 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <ShieldIcon size={28} className="shrink-0 text-sage" />
            <div>
              <h2 className="font-display text-xl font-black">
                {dictionary.common.culturalReview}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                This entry is a starting point, not a claim of universal experience.
                Regional variants, corrections and additional sources can be reviewed
                by editors before publication. Report a concern through the content
                policy page.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export async function MemoryDetailPage({
  locale: rawLocale,
  slug,
}: {
  locale: string;
  slug: string;
}) {
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const memory = getMemory(slug);
  if (!memory) return null;
  const country = getCountryByCode(memory.countryCode);
  const decade = getDecade(memory.decadeSlug);
  const related = (await import("@/content")).memories
    .filter(
      (item) =>
        item.slug !== memory.slug &&
        (item.countryCode === memory.countryCode ||
          item.category === memory.category),
    )
    .slice(0, 3);

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={memory.title}
        description={memory.story}
        kicker={memory.category}
        icon={<GlobeIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.memoryWall,
            href: localePath(locale, "/memory-wall"),
          },
          { label: memory.title },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <InfoPill icon={<MapPinIcon size={13} />}>
            {country?.flag} {country?.name}
            {memory.region ? ` · ${memory.region}` : ""}
          </InfoPill>
          <InfoPill icon={<ClockIcon size={13} />}>
            {decade?.label}
          </InfoPill>
          {memory.isIllustrative && (
            <InfoPill icon={<CompassIcon size={13} />}>
              {dictionary.common.demo}
            </InfoPill>
          )}
        </div>
      </PageHero>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {memory.isIllustrative && (
          <div className="mb-8 rounded-2xl border-2 border-orange/50 bg-orange/10 p-5 text-sm leading-6 text-muted">
            <strong className="text-ink">Illustrative demo memory.</strong> This is a
            composite written to demonstrate the archive design. It is not a real
            user submission and does not represent a specific person.
          </div>
        )}
        <blockquote className="font-display text-2xl font-black leading-relaxed tracking-[-0.025em] sm:text-3xl">
          “{memory.story}”
        </blockquote>
        <footer className="mt-8 border-y-2 border-line py-5">
          <p className="text-xs font-black uppercase tracking-widest text-muted">
            Shared by
          </p>
          <p className="mt-2 font-extrabold">{memory.displayName}</p>
          <p className="mt-1 text-sm text-muted">
            {memory.language.toUpperCase()} · {dictionary.common.published}
          </p>
        </footer>
        <div className="mt-8 flex items-start gap-4 rounded-3xl border-2 border-ink bg-sage/15 p-5">
          <ShieldIcon size={26} className="shrink-0 text-sage" />
          <p className="text-sm leading-6 text-muted">
            Public memories are reviewed before publication. Personal addresses,
            phone numbers, precise locations and identifying details about children
            should not be shared. Unsafe activities are presented only as historical
            context, never as instructions or challenges.
          </p>
        </div>
        <section className="mt-12">
          <h2 className="font-display text-2xl font-black tracking-tight">
            More from the memory wall
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <MemoryCard key={item.slug} memory={item} locale={locale} />
            ))}
          </div>
        </section>
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { searchContent, searchSuggestions } from "@/lib/search";
import { getCountryByCode } from "@/content";
import { Breadcrumbs, EmptyState, PageHero } from "@/components/ui";
import { SearchForm } from "@/components/search-form";
import {
  ArrowRightIcon,
  BookIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  MapPinIcon,
  SearchIcon,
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
    title: dictionary.pages.searchTitle,
    description: dictionary.common.searchHint,
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const query = (await searchParams) ?? {};
  const q = typeof query.q === "string" ? query.q : "";
  const countryCode = typeof query.country === "string" ? query.country : "";
  const decadeSlug = typeof query.decade === "string" ? query.decade : "";
  const type = typeof query.type === "string" ? query.type : "";
  const results = searchContent(q, { countryCode, decadeSlug, type });

  const typeIcon = {
    country: GlobeIcon,
    decade: CompassIcon,
    game: GamepadIcon,
    article: BookIcon,
    memory: MapPinIcon,
    quiz: BookIcon,
  };

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={dictionary.pages.searchTitle}
        description={dictionary.common.searchHint}
        kicker={dictionary.common.search}
        icon={<SearchIcon size={64} />}
        breadcrumbs={[{ label: dictionary.common.search }]}
      >
        <SearchForm locale={locale} dictionary={dictionary} defaultValue={q} />
      </PageHero>

      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <form method="get" className="grid gap-3 rounded-3xl border-2 border-line bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <input type="hidden" name="q" value={q} />
          <label className="grid gap-1.5 text-xs font-black uppercase tracking-wider text-muted">
            {dictionary.common.country}
            <select
              name="country"
              defaultValue={countryCode}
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
          <label className="grid gap-1.5 text-xs font-black uppercase tracking-wider text-muted">
            {dictionary.common.decade}
            <select
              name="decade"
              defaultValue={decadeSlug}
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
          <label className="grid gap-1.5 text-xs font-black uppercase tracking-wider text-muted">
            Type
            <select
              name="type"
              defaultValue={type}
              className="rounded-xl border-2 border-line bg-paper px-3 py-2.5 text-sm font-bold normal-case tracking-normal text-ink"
            >
              <option value="">All types</option>
              {["country", "decade", "game", "article", "memory", "quiz"].map(
                (item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                ),
              )}
            </select>
          </label>
          <div className="flex items-end">
            <button type="submit" className="retro-button w-full">
              {dictionary.common.search}
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-bold text-muted" aria-live="polite">
            {q ? (
              <>
                {results.length} {dictionary.common.results.toLowerCase()} for “{q}”
              </>
            ) : (
              <>{dictionary.common.explore}</>
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {searchSuggestions().map((suggestion) => (
              <Link
                key={suggestion}
                href={`${localePath(locale, "/search")}?q=${encodeURIComponent(suggestion)}`}
                className="chip hover:border-ink hover:text-ink"
              >
                {suggestion}
              </Link>
            ))}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-4">
            {results.map((result) => {
              const Icon = typeIcon[result.type];
              const country = result.countryCode
                ? getCountryByCode(result.countryCode)
                : null;
              return (
                <Link
                  key={`${result.type}-${result.href}`}
                  href={localePath(locale, result.href)}
                  className="retro-card-sm card-link group grid gap-4 rounded-3xl p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-lavender/20">
                    <Icon size={23} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">{result.type}</span>
                      {country && (
                        <span className="text-xs font-bold text-muted">
                          {country.flag} {country.name}
                        </span>
                      )}
                      {result.decadeSlug && (
                        <span className="text-xs font-bold text-muted">
                          {result.decadeSlug.replace("-", "–")}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 font-display text-xl font-black tracking-tight">
                      {result.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                      {result.description}
                    </p>
                  </div>
                  <ArrowRightIcon
                    size={20} className="hidden transition-transform group-hover:translate-x-1 sm:block rtl-flip" />
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState
              title={dictionary.common.noResults}
              description={dictionary.common.noResultsHint}
              href={localePath(locale, "/countries")}
              linkLabel={dictionary.nav.countries}
            />
          </div>
        )}
      </div>
    </>
  );
}

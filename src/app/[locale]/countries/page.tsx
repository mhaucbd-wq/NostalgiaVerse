import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { countries } from "@/content";
import { Breadcrumbs, CountryCard, PageHero } from "@/components/ui";
import { GlobeIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.countriesTitle,
    description: dictionary.pages.countriesDescription,
  };
}

export default async function CountriesPage({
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
        title={dictionary.pages.countriesTitle}
        description={dictionary.pages.countriesDescription}
        kicker={dictionary.common.explore}
        icon={<GlobeIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.countries }]}
      />
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <CountryCard
              key={country.code}
              country={country}
              locale={locale}
              dictionary={dictionary}
            />
          ))}
        </div>
        <div className="mt-12 rounded-3xl border-2 border-line bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-black tracking-tight">
            {dictionary.common.culturalReview}
          </h2>
          <p className="mt-3 max-w-4xl leading-7 text-muted">
            Country pages are editorial starting points, not claims that everyone in a
            country shares the same childhood. Regional, linguistic, religious,
            generational and family differences are part of the archive. New countries
            can be added through the content model without changing the route
            architecture.
          </p>
        </div>
      </section>
    </>
  );
}
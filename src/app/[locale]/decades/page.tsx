import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { decadeGroups, decades } from "@/content";
import { Breadcrumbs, DecadeCard, PageHero } from "@/components/ui";
import Link from "next/link";
import { ArrowRightIcon, ClockIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.decadesTitle,
    description: dictionary.pages.decadesDescription,
  };
}

export default async function DecadesPage({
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
        title={dictionary.pages.decadesTitle}
        description={dictionary.pages.decadesDescription}
        kicker="1990 → 2019"
        icon={<ClockIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.decades }]}
      />
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {decades.map((decade) => (
            <DecadeCard
              key={decade.slug}
              decade={decade}
              locale={locale}
              dictionary={dictionary}
            />
          ))}
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {decadeGroups.map((group) => (
            <div key={group.slug} className="rounded-3xl border-2 border-ink bg-plum p-6 text-[#f8efdb]">
              <Link
                href={localePath(locale, `/decades/era/${group.slug}`)}
                className="group inline-flex items-center gap-2 font-pixel text-xs font-black uppercase tracking-[0.15em] text-orange hover:underline"
              >
                {group.label}
                <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1 rtl-flip" />
              </Link>
              <div className="mt-5 grid gap-3">
                {group.decadeSlugs.map((slug) => {
                  const decade = decades.find((item) => item.slug === slug)!;
                  return (
                    <Link
                      key={slug}
                      href={localePath(locale, `/decades/${slug}`)}
                      className="flex items-center justify-between rounded-2xl border border-[#675079] bg-[#2b1e41] px-4 py-3 text-sm font-extrabold hover:border-lavender"
                    >
                      {decade.label}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
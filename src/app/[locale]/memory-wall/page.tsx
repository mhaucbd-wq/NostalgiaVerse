import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { memories } from "@/content";
import { Breadcrumbs, MemoryCard, PageHero } from "@/components/ui";
import { GlobeIcon, ShieldIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.memoryTitle,
    description: dictionary.pages.memoryDescription,
  };
}

export default async function MemoryWallPage({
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
        title={dictionary.pages.memoryTitle}
        description={dictionary.pages.memoryDescription}
        kicker={`${memories.length} ${dictionary.common.demo.toLowerCase()}`}
        icon={<GlobeIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.memoryWall }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="flex items-start gap-4 rounded-3xl border-2 border-ink bg-orange/10 p-5 sm:p-6">
            <ShieldIcon size={28} className="mt-0.5 shrink-0 text-orange" />
            <div>
              <h2 className="font-display text-xl font-black">
                Illustrative memories, clearly labelled
              </h2>
              <p className="mt-2 max-w-4xl text-sm leading-6 text-muted">
                Every entry below is an original illustrative composite, not a real
                user account. Public submissions open in Phase 4 with contributor
                terms, privacy checks and moderation before publication.
              </p>
            </div>
          </div>
          <div className="flex items-center rounded-3xl border-2 border-dashed border-line bg-card p-5">
            <div>
              <p className="font-extrabold">Share your memory</p>
              <p className="mt-1 text-xs text-muted">Publishing opens in Phase 4</p>
              <span className="chip mt-3">Planned</span>
            </div>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {memories.map((memory) => (
            <MemoryCard key={memory.slug} memory={memory} locale={locale} />
          ))}
        </div>
      </div>
    </>
  );
}

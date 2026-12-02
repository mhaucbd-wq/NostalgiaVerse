import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { Breadcrumbs, PageHero } from "@/components/ui";
import {
  ArrowRightIcon,
  CheckIcon,
  HeartIcon,
  LockIcon,
  ShieldIcon,
  UsersIcon,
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
    title: dictionary.pages.communityTitle,
    description: dictionary.pages.communityDescription,
  };
}

export default async function CommunityPage({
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
        title={dictionary.pages.communityTitle}
        description={dictionary.pages.communityDescription}
        kicker="Phase 4"
        icon={<UsersIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.community }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: HeartIcon,
              title: "Reactions with restraint",
              text: "A small set of warm reactions rather than public popularity contests. Counts can be hidden for younger users.",
            },
            {
              icon: ShieldIcon,
              title: "Moderation before reach",
              text: "Public memories and comments enter a review queue. Reports have clear reasons, priorities and an audit trail.",
            },
            {
              icon: LockIcon,
              title: "No open private messaging",
              text: "Children do not get unrestricted private messages. Public interactions are limited and safety controls are never paywalled.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <section key={item.title} className="retro-card-sm rounded-3xl p-6">
                <Icon size={29} className="text-orange" />
                <h2 className="mt-4 font-display text-2xl font-black tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </section>
            );
          })}
        </div>

        <section className="mt-14">
          <p className="section-kicker">Community roadmap</p>
          <h2 className="section-title mt-5">What opens in Phase 4</h2>
          <div className="mt-7 grid gap-3 md:grid-cols-2">
            {[
              "Moderated memory submissions with country, region, decade and language",
              "Reactions, favourites and threaded comments with age-appropriate limits",
              "Reporting, blocking and moderator escalation",
              "Featured memories and editor-curated cultural collections",
              "Contributor agreement, copyright reporting and takedown workflow",
              "Private-by-default settings for children and teens",
              "No precise public location sharing",
              "No behavioural advertising targeted at children",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border-2 border-line bg-card p-4">
                <CheckIcon size={19} className="mt-0.5 shrink-0 text-sage" />
                <span className="text-sm font-bold leading-6">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-5 rounded-3xl border-2 border-ink bg-plum p-6 text-[#f8efdb] sm:flex-row sm:items-center sm:p-8">
          <div className="flex-1">
            <h2 className="font-display text-2xl font-black">Explore the demo memory wall</h2>
            <p className="mt-2 text-sm leading-6 text-[#c9bed5]">
              See how personal stories will be presented with broad regional context,
              decade labels and clear demo attribution.
            </p>
          </div>
          <Link
            href={localePath(locale, "/memory-wall")}
            className="retro-button shrink-0 border-[#f8efdb] bg-[#f8efdb] text-[#171225]"
          >
            {dictionary.nav.memoryWall}
            <ArrowRightIcon size={17} className="rtl-flip" />
          </Link>
        </div>
      </div>
    </>
  );
}

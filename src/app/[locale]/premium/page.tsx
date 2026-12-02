import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { Breadcrumbs, PageHero } from "@/components/ui";
import {
  ArrowRightIcon,
  CheckIcon,
  LockIcon,
  ShieldIcon,
  StarIcon,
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
    title: dictionary.pages.premiumTitle,
    description: dictionary.pages.premiumDescription,
  };
}

export default async function PremiumPage({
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
        title={dictionary.pages.premiumTitle}
        description={dictionary.pages.premiumDescription}
        kicker="Phase 5 · Demo architecture"
        icon={<StarIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.premium }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="retro-card-sm rounded-[2rem] p-6 sm:p-8">
            <p className="section-kicker">For everyone</p>
            <h2 className="mt-5 font-display text-4xl font-black tracking-[-0.04em]">
              {dictionary.common.free}
            </h2>
            <p className="mt-4 leading-7 text-muted">
              The core cultural archive and safe community experience should be
              available without a payment method.
            </p>
            <ul className="mt-7 grid gap-4">
              {[
                "Selected browser games",
                "Public nostalgia library",
                "Country and decade exploration",
                "Daily quizzes",
                "Limited favourites",
                "Safe community browsing",
                "All privacy and child-safety controls",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm font-bold leading-6">
                  <CheckIcon size={19} className="mt-0.5 shrink-0 text-sage" />
                  {feature}
                </li>
              ))}
            </ul>
            <span className="chip mt-8">Available in the demo</span>
          </section>

          <section className="retro-card-sm rounded-[2rem] bg-plum p-6 text-[#f8efdb] sm:p-8">
            <p className="section-kicker text-[#c9bed5]">More ways to play</p>
            <h2 className="mt-5 font-display text-4xl font-black tracking-[-0.04em]">
              {dictionary.common.premium}
            </h2>
            <p className="mt-4 leading-7 text-[#c9bed5]">
              Premium will support the platform through optional games, collections
              and personalisation. No price is invented here: country and currency
              pricing must be configured after payment-provider testing.
            </p>
            <ul className="mt-7 grid gap-4">
              {[
                "Additional original games",
                "Special game modes",
                "Exclusive memory collections",
                "Custom profile themes",
                "Advanced achievements",
                "Ad-free browsing",
                "Expanded personal collections and quiz packs",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm font-bold leading-6">
                  <CheckIcon size={19} className="mt-0.5 shrink-0 text-sage" />
                  {feature}
                </li>
              ))}
            </ul>
            <span className="chip mt-8 border-[#675079] bg-[#2b1e41] text-[#c9bed5]">
              Payments not enabled in Phase 1
            </span>
          </section>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border-2 border-ink bg-sage/15 p-6">
            <ShieldIcon size={28} className="text-sage" />
            <h2 className="mt-4 font-display text-2xl font-black">
              Safety is never a premium feature
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Private profiles, blocking, reporting, moderation, account deletion,
              data export and child-protection controls remain available to every
              member regardless of plan.
            </p>
          </section>
          <section className="rounded-3xl border-2 border-ink bg-lavender/15 p-6">
            <LockIcon size={28} className="text-orange" />
            <h2 className="mt-4 font-display text-2xl font-black">
              No invented pricing or provider
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              The Prisma schema supports plans, country-specific prices, subscriptions
              and payments. A demo provider can be used in Phase 5; real payments
              require provider selection, legal review, webhook testing and secure
              server-side credentials.
            </p>
          </section>
        </div>

        <div className="mt-10 rounded-3xl border-2 border-dashed border-line bg-card p-6 text-center">
          <p className="font-extrabold">Membership checkout is intentionally disabled.</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-muted">
            This page explains the model without presenting a fake purchase button.
            Phase 5 will add authentication, entitlements, subscription management and
            a clearly labelled demo payment mode before any live provider is enabled.
          </p>
          <Link
            href={localePath(locale, "/roadmap")}
            className="mt-5 inline-flex items-center gap-2 text-sm font-black text-orange hover:underline"
          >
            View the implementation roadmap
            <ArrowRightIcon size={16} className="rtl-flip" />
          </Link>
        </div>
      </div>
    </>
  );
}

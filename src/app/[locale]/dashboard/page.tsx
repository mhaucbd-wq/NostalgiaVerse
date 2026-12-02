import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { Breadcrumbs, PageHero } from "@/components/ui";
import {
  ArrowRightIcon,
  BookIcon,
  GamepadIcon,
  HeartIcon,
  LockIcon,
  TrophyIcon,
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
  return { title: dictionary.pages.dashboardTitle, robots: { index: false } };
}

export default async function DashboardPage({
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
        title={dictionary.pages.dashboardTitle}
        description="A preview of the account area planned for Phase 5. No account is required for the current demo, and no personal data is collected here."
        kicker="Phase 5 · Account architecture"
        icon={<UsersIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.dashboard }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 flex items-start gap-4 rounded-3xl border-2 border-ink bg-orange/10 p-5 sm:p-6">
          <LockIcon size={28} className="mt-0.5 shrink-0 text-orange" />
          <div>
            <h2 className="font-display text-xl font-black">
              Authentication is not enabled in Phase 1
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-muted">
              Registration, login, password reset and account deletion arrive in
              Phase 5 using an established authentication library. The cards below
              describe planned functionality; they are not fake account controls.
            </p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[
            {
              icon: GamepadIcon,
              title: "Favourite games",
              text: "Save a limited free collection or an expanded premium collection.",
            },
            {
              icon: BookIcon,
              title: "Quiz history",
              text: "Review personal results and explanations. Public leaderboards are opt-in only.",
            },
            {
              icon: TrophyIcon,
              title: "Achievements",
              text: "Earn thoughtful badges for exploration and learning, never for unsafe real-world acts.",
            },
            {
              icon: HeartIcon,
              title: "Saved memories",
              text: "Keep private favourites and organise them into personal collections.",
            },
            {
              icon: UsersIcon,
              title: "Profile and preferences",
              text: "Language, country, theme, sound, accessibility and privacy settings in one place.",
            },
            {
              icon: LockIcon,
              title: "Privacy and deletion",
              text: "Export data, manage retention and securely request account deletion. Never paywalled.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <section key={item.title} className="retro-card-sm rounded-3xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <Icon size={27} className="text-orange" />
                  <span className="chip">Planned</span>
                </div>
                <h2 className="mt-4 font-display text-xl font-black">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </section>
            );
          })}
        </div>
        <div className="mt-10 rounded-3xl border-2 border-dashed border-line bg-card p-6">
          <h2 className="font-display text-2xl font-black">Try the account-free features</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Quizzes already save best scores locally in your browser. No sign-in, email
            address or personal profile is needed.
          </p>
          <Link
            href={localePath(locale, "/quizzes")}
            className="retro-button mt-5"
          >
            {dictionary.nav.quizzes}
            <ArrowRightIcon size={17} className="rtl-flip" />
          </Link>
        </div>
      </div>
    </>
  );
}

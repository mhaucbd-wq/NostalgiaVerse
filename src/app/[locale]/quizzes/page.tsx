import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { quizzes } from "@/content";
import { Breadcrumbs, PageHero, QuizCard } from "@/components/ui";
import { BookIcon, ShieldIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.pages.quizzesTitle,
    description: dictionary.pages.quizzesDescription,
  };
}

export default async function QuizzesPage({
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
        title={dictionary.pages.quizzesTitle}
        description={dictionary.pages.quizzesDescription}
        kicker={`${quizzes.length} ${dictionary.common.questions}`}
        icon={<BookIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.quizzes }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 flex items-start gap-4 rounded-3xl border-2 border-ink bg-sage/15 p-5 sm:p-6">
          <ShieldIcon size={28} className="mt-0.5 shrink-0 text-sage" />
          <div>
            <h2 className="font-display text-xl font-black">
              Private by default
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-muted">
              These quizzes work without an account. Your best percentage is stored
              only in this browser using local storage. There is no public
              leaderboard, no personal profile and no behavioural advertising. Clear
              site data to remove it.
            </p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.slug}
              quiz={quiz}
              locale={locale}
              dictionary={dictionary}
            />
          ))}
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getQuiz, quizzes } from "@/content";
import { Breadcrumbs, PageHero } from "@/components/ui";
import { QuizPlayer } from "@/components/quiz-player";
import { BookIcon } from "@/components/icons";

export function generateStaticParams() {
  return quizzes.map((quiz) => ({ slug: quiz.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const quiz = getQuiz(slug);
  if (!quiz) return {};
  return { title: quiz.title, description: quiz.description };
}

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const quiz = getQuiz(slug);
  if (!quiz) notFound();

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={quiz.title}
        description={quiz.description}
        kicker={quiz.category}
        icon={<BookIcon size={64} />}
        breadcrumbs={[
          {
            label: dictionary.nav.quizzes,
            href: localePath(locale, "/quizzes"),
          },
          { label: quiz.title },
        ]}
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <QuizPlayer quiz={quiz} locale={locale} dictionary={dictionary} />
      </div>
    </>
  );
}
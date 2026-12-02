import Link from "next/link";
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Breadcrumbs, PageHero } from "./ui";
import { ArrowRightIcon, ShieldIcon } from "./icons";

export interface InfoSection {
  title: string;
  body: string[];
  bullets?: string[];
}

export function InfoPage({
  locale,
  dictionary,
  title,
  description,
  kicker,
  sections,
  related,
}: {
  locale: Locale;
  dictionary: Dictionary;
  title: string;
  description: string;
  kicker: string;
  sections: InfoSection[];
  related?: Array<{ href: string; label: string }>;
}) {
  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={title}
        description={description}
        kicker={kicker}
        icon={<ShieldIcon size={64} />}
        breadcrumbs={[{ label: title }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-muted">
              {dictionary.common.onThisPage}
            </p>
            <nav className="mt-4 grid gap-1" aria-label={dictionary.common.onThisPage}>
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#section-${index + 1}`}
                  className="rounded-xl border-s-2 border-line px-3 py-2 text-sm font-bold text-muted hover:border-orange hover:text-ink"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
        <div className="min-w-0">
          <div className="mb-8 rounded-2xl border-s-4 border-orange bg-orange/10 p-4 text-sm leading-6 text-muted">
            This is a Phase 1 policy and architecture statement, not a substitute for
            legal advice. Launch countries require qualified legal and child-safety
            review before real accounts or public submissions are enabled.
          </div>
          {sections.map((section, index) => (
            <section
              key={section.title}
              id={`section-${index + 1}`}
              className="mb-10 scroll-mt-28"
            >
              <h2 className="font-display text-3xl font-black tracking-[-0.035em]">
                {section.title}
              </h2>
              <div className="prose-nostalgia mt-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 grid gap-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-2xl border-2 border-line bg-card p-4 text-sm font-bold leading-6"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 bg-orange shadow-[2px_2px_0_var(--lavender)]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {related && related.length > 0 && (
            <div className="mt-12 border-t-2 border-line pt-8">
              <h2 className="font-display text-2xl font-black">Related pages</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.href}
                    href={localePath(locale, item.href)}
                    className="retro-card-sm card-link group flex items-center justify-between rounded-2xl p-4 font-extrabold"
                  >
                    {item.label}
                    <ArrowRightIcon
                      size={17} className="transition-transform group-hover:translate-x-1 rtl-flip" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
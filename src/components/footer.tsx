import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Logo } from "./logo";
import { FooterLanguageLinks } from "./language-switcher";
import { HeartIcon, ShieldIcon } from "./icons";

export function Footer({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const exploreLinks = [
    ["/games", dictionary.nav.games],
    ["/traditional-games", dictionary.nav.traditionalGames],
    ["/library", dictionary.nav.library],
    ["/countries", dictionary.nav.countries],
    ["/decades", dictionary.nav.decades],
    ["/quizzes", dictionary.nav.quizzes],
    ["/memory-wall", dictionary.nav.memoryWall],
    ["/rivers-village", dictionary.nav.riversVillage],
  ] as const;

  const trustLinks = [
    ["/child-safety", dictionary.footer.childSafety],
    ["/privacy", dictionary.footer.privacy],
    ["/terms", dictionary.footer.terms],
    ["/content-policy", dictionary.footer.contentPolicy],
    ["/community", dictionary.nav.community],
    ["/premium", dictionary.nav.premium],
  ] as const;

  return (
    <footer className="border-t-2 border-ink bg-night text-[#f8efdb]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr]">
          <div>
            <div className="[&_span]:text-[#f8efdb] [&_.text-orange]:text-[#f3a56f]">
              <Logo locale={locale} />
            </div>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#c9bed5]">
              {dictionary.footer.tagline}
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#4c3c61] bg-[#211833] p-4">
              <ShieldIcon size={22} className="mt-0.5 shrink-0 text-[#93b99e]" />
              <p className="text-sm leading-6 text-[#c9bed5]">
                {dictionary.common.safeByDesign}. {dictionary.common.demoNotice}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.16em] text-[#f3a56f]">
              {dictionary.footer.explore}
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {exploreLinks.map(([path, label]) => (
                <li key={path}>
                  <Link
                    href={localePath(locale, path)}
                    className="text-sm font-semibold text-[#c9bed5] hover:text-[#f8efdb] hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.16em] text-[#f3a56f]">
              {dictionary.footer.trust}
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {trustLinks.map(([path, label]) => (
                <li key={path}>
                  <Link
                    href={localePath(locale, path)}
                    className="text-sm font-semibold text-[#c9bed5] hover:text-[#f8efdb] hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <FooterLanguageLinks
            locale={locale}
            label={dictionary.common.language}
          />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#4c3c61] pt-6 text-xs leading-6 text-[#a99bb8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getUTCFullYear()} NostalgiaVerse. {dictionary.footer.rights}
          </p>
          <p className="flex items-center gap-2">
            {dictionary.footer.builtWith}
            <HeartIcon size={14} className="text-[#ed8b4b]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
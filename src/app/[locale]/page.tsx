import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import {
  articles,
  collections,
  countries,
  decades,
  games,
  memories,
  quizzes,
} from "@/content";
import { SearchForm } from "@/components/search-form";
import {
  ArticleCard,
  CountryCard,
  DecadeCard,
  GameCard,
  MemoryCard,
  QuizCard,
  SectionHeader,
} from "@/components/ui";
import {
  CollectionIllustration,
  HeroIllustration,
  PenFightIllustration,
  RiverIllustration,
} from "@/components/illustrations";
import {
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  HeartIcon,
  LockIcon,
  RiverIcon,
  ShieldIcon,
  SparkIcon,
  StarIcon,
} from "@/components/icons";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);
  const t = dictionary.home;
  const common = dictionary.common;
  const featuredGames = games.filter((game) => game.featured).slice(0, 6);
  const featuredArticles = articles.filter((article) => article.featured).slice(0, 4);
  const featuredMemories = memories.filter((memory) => memory.featured).slice(0, 6);
  const featuredQuizzes = quizzes.filter((quiz) => quiz.featured).slice(0, 4);
  const penFight = games.find((game) => game.slug === "pen-fight")!;
  const riverGames = games.filter((game) => game.family === "river-village" || game.family === "simulation");

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-ink bg-night text-[#f8efdb]">
        <div className="pixel-grid absolute inset-0 opacity-50" />
        <div className="absolute -start-32 top-10 h-80 w-80 rounded-full bg-lavender/15 blur-3xl" />
        <div className="absolute -end-24 bottom-0 h-96 w-96 rounded-full bg-orange/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <p className="section-kicker text-[#c9bed5]">{t.eyebrow}</p>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(3.1rem,7.5vw,6.8rem)] font-black leading-[0.9] tracking-[-0.065em]">
              {t.heroTitle}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#c9bed5] sm:text-xl">
              {t.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localePath(locale, "/countries")} className="retro-button">
                {t.heroPrimary}
                <ArrowRightIcon size={19} className="rtl-flip" />
              </Link>
              <Link
                href={localePath(locale, "/library")}
                className="retro-button retro-button-secondary border-[#c9bed5] bg-transparent text-[#f8efdb] shadow-none hover:bg-[#2b1e41]"
              >
                {t.heroSecondary}
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-[#a99bb8]">
              <span className="inline-flex items-center gap-2">
                <GlobeIcon size={16} className="text-lavender" />
                {countries.length} {dictionary.nav.countries.toLowerCase()}
              </span>
              <span className="inline-flex items-center gap-2">
                <GamepadIcon size={16} className="text-orange" />
                {games.length} {dictionary.common.originalImplementation.toLowerCase()}
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldIcon size={16} className="text-sage" />
                {common.safeByDesign}
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">
            <div className="absolute -inset-4 -rotate-2 rounded-[2.5rem] border-2 border-dashed border-lavender/30" />
            <HeroIllustration className="relative animate-float rounded-[2rem]" />
            <div className="absolute -bottom-4 -start-3 rotate-[-4deg] rounded-xl border-2 border-ink bg-[#f4d37a] px-4 py-2 font-pixel text-xs font-black text-[#2b2038] shadow-retro-sm sm:-start-7">
              EST. 1990 → 2019
            </div>
            <div className="absolute -end-2 top-7 rotate-3 rounded-xl border-2 border-ink bg-[#b9a3e3] px-3 py-2 font-pixel text-[0.65rem] font-black text-[#2b2038] shadow-retro-sm sm:-end-5">
              +1 MEMORY
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b-2 border-ink bg-orange/15 py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="section-kicker justify-center">{t.searchTitle}</p>
          <div className="mt-5 flex justify-center">
            <SearchForm locale={locale} dictionary={dictionary} />
          </div>
          <p className="mt-4 text-xs font-semibold text-muted">{common.searchHint}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          kicker={dictionary.nav.countries}
          title={t.countriesTitle}
          description={t.countriesDescription}
          href={localePath(locale, "/countries")}
          linkLabel={common.viewAll}
        />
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
      </section>

      <section className="border-y-2 border-ink bg-plum py-16 text-[#f8efdb] sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={dictionary.nav.decades}
            title={t.decadesTitle}
            description={t.decadesDescription}
            href={localePath(locale, "/decades")}
            linkLabel={common.viewAll}
            className="[&_h2]:text-[#f8efdb] [&_.section-copy]:text-[#c9bed5] [&_.section-kicker]:text-[#c9bed5] [&_a]:text-[#f8efdb]"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {decades.map((decade) => (
              <Link
                key={decade.slug}
                href={localePath(locale, `/decades/${decade.slug}`)}
                className="group rounded-3xl border-2 border-[#675079] bg-[#2b1e41] p-5 transition-all hover:-translate-y-1 hover:border-lavender hover:bg-[#382751]"
              >
                <span className="font-pixel text-xs font-black text-orange">
                  {decade.label}
                </span>
                <p className="mt-4 line-clamp-5 text-sm leading-6 text-[#c9bed5]">
                  {decade.summary}
                </p>
                <ArrowRightIcon
                  size={18} className="mt-5 text-lavender transition-transform group-hover:translate-x-1 rtl-flip" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          kicker={dictionary.nav.games}
          title={t.gamesTitle}
          description={t.gamesDescription}
          href={localePath(locale, "/games")}
          linkLabel={common.viewAll}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGames.map((game) => (
            <GameCard
              key={game.slug}
              game={game}
              locale={locale}
              dictionary={dictionary}
            />
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-sage/15 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={dictionary.nav.traditionalGames}
            title={t.traditionalTitle}
            description={t.traditionalDescription}
            href={localePath(locale, "/traditional-games")}
            linkLabel={common.explore}
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["Marbles", "Circle of Seasons", "/games/marbles-garden", "◉"],
              ["Lattu", "Spin & Balance", "/games/lattu-spin", "◆"],
              ["Hopscotch", "Chalk Trail", "/games/hopscotch-trail", "▦"],
              ["Lagori", "Seven Stones", "/games/lagori-tower", "▥"],
            ].map(([name, subtitle, href, symbol]) => (
              <Link
                key={href}
                href={localePath(locale, href)}
                className="group flex items-center gap-4 rounded-3xl border-2 border-ink bg-card p-4 shadow-retro-sm transition-transform hover:-translate-y-1"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-cream font-display text-3xl font-black text-orange">
                  {symbol}
                </span>
                <span>
                  <span className="block font-display text-xl font-black">{name}</span>
                  <span className="mt-1 block text-sm text-muted">{subtitle}</span>
                </span>
                <ArrowRightIcon
                  size={18} className="ms-auto transition-transform group-hover:translate-x-1 rtl-flip" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] border-2 border-dashed border-orange/45" />
            <PenFightIllustration className="relative rounded-[2rem] border-2 border-ink shadow-retro" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="section-kicker">{t.penFightBadge}</p>
            <h2 className="section-title mt-5">{t.penFightTitle}</h2>
            <p className="section-copy mt-5">{t.penFightDescription}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {penFight.modes.map((mode) => (
                <div key={mode} className="flex items-center gap-3 rounded-2xl border-2 border-line bg-card p-3.5">
                  <CheckIcon size={18} className="shrink-0 text-sage" />
                  <span className="text-sm font-bold">{mode}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border-s-4 border-orange bg-orange/10 p-4 text-sm leading-6 text-muted">
              <strong className="text-ink">{common.safetyNote}:</strong> {penFight.safety}
            </div>
            <Link
              href={localePath(locale, "/games/pen-fight")}
              className="retro-button mt-7"
            >
              {common.viewGamePlan}
              <ArrowRightIcon size={18} className="rtl-flip" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-[#dfe9df] py-16 dark:bg-[#1d302a] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="section-kicker">{t.riversBadge}</p>
              <h2 className="section-title mt-5">{t.riversTitle}</h2>
              <p className="section-copy mt-5">{t.riversDescription}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {riverGames.map((game) => (
                  <Link
                    key={game.slug}
                    href={localePath(locale, `/games/${game.slug}`)}
                    className="group rounded-2xl border-2 border-ink/70 bg-card/75 p-4 transition-colors hover:bg-card"
                  >
                    <span className="flex items-center gap-2 font-extrabold">
                      <RiverIcon size={17} className="text-sky" />
                      {game.title}
                    </span>
                    <span className="mt-2 line-clamp-2 block text-xs leading-5 text-muted">
                      {game.summary}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href={localePath(locale, "/rivers-village")}
                className="retro-button mt-7"
              >
                {common.explore}
                <ArrowRightIcon size={18} className="rtl-flip" />
              </Link>
            </div>
            <div className="relative">
              <RiverIllustration className="rounded-[2rem] border-2 border-ink shadow-retro" />
              <div className="absolute -bottom-5 end-5 max-w-[240px] rotate-2 rounded-2xl border-2 border-ink bg-card p-4 shadow-retro-sm">
                <p className="font-pixel text-[0.65rem] font-black uppercase tracking-widest text-muted">
                  {common.safetyNote}
                </p>
                <p className="mt-2 text-xs font-bold leading-5">
                  Stories are memories, never instructions or challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          kicker={dictionary.nav.library}
          title={t.collectionsTitle}
          description={t.collectionsDescription}
          href={localePath(locale, "/library")}
          linkLabel={common.viewAll}
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {collections.map((collection, index) => (
            <Link
              key={collection.slug}
              href={localePath(locale, `/library?collection=${collection.slug}`)}
              className="retro-card-sm card-link group overflow-hidden rounded-3xl"
            >
              <CollectionIllustration variant={index} className="border-b-2 border-ink" />
              <div className="p-5">
                <h3 className="font-display text-xl font-black tracking-tight">
                  {collection.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-black">
                  {common.explore}
                  <ArrowRightIcon
                    size={15} className="transition-transform group-hover:translate-x-1 rtl-flip" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-lavender/15 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={dictionary.nav.quizzes}
            title={t.quizzesTitle}
            description={t.quizzesDescription}
            href={localePath(locale, "/quizzes")}
            linkLabel={common.viewAll}
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {featuredQuizzes.map((quiz) => (
              <QuizCard
                key={quiz.slug}
                quiz={quiz}
                locale={locale}
                dictionary={dictionary}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          kicker={dictionary.nav.memoryWall}
          title={t.memoryWallTitle}
          description={t.memoryWallDescription}
          href={localePath(locale, "/memory-wall")}
          linkLabel={common.viewAll}
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredMemories.map((memory) => (
            <MemoryCard key={memory.slug} memory={memory} locale={locale} />
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-orange/15 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-kicker">{dictionary.nav.premium}</p>
              <h2 className="section-title mt-5">{t.premiumTitle}</h2>
              <p className="section-copy mt-5">{t.premiumDescription}</p>
              <Link
                href={localePath(locale, "/premium")}
                className="retro-button mt-7"
              >
                {t.premiumCta}
                <ArrowRightIcon size={18} className="rtl-flip" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="retro-card-sm rounded-3xl bg-card p-6">
                <HeartIcon size={28} className="text-orange" />
                <h3 className="mt-4 font-display text-2xl font-black">{common.free}</h3>
                <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted">
                  {["Selected browser games", "Public nostalgia library", "Country and decade exploration", "Daily quizzes", "Safe community browsing"].map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckIcon size={17} className="mt-1 shrink-0 text-sage" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="retro-card-sm rounded-3xl bg-plum p-6 text-[#f8efdb]">
                <StarIcon size={28} className="text-orange" />
                <h3 className="mt-4 font-display text-2xl font-black">{common.premium}</h3>
                <ul className="mt-4 grid gap-3 text-sm leading-6 text-[#c9bed5]">
                  {["Additional original games", "Special game modes", "Exclusive memory collections", "Custom profile themes", "Expanded quiz packs"].map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckIcon size={17} className="mt-1 shrink-0 text-sage" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldIcon,
              title: dictionary.footer.childSafety,
              text: "Private-by-default profiles, no child direct messages, moderated public submissions and no behavioural ads for children.",
              href: "/child-safety",
            },
            {
              icon: LockIcon,
              title: dictionary.footer.privacy,
              text: "Minimal data collection, no precise public locations, clear retention controls and safety features that are never paywalled.",
              href: "/privacy",
            },
            {
              icon: CompassIcon,
              title: dictionary.footer.contentPolicy,
              text: "Original games, licensed media, contributor attribution, cultural review and a documented takedown process.",
              href: "/content-policy",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                className="group rounded-3xl border-2 border-line bg-card p-5 transition-colors hover:border-ink"
              >
                <Icon size={25} className="text-orange" />
                <h3 className="mt-4 font-display text-lg font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-black">
                  {common.learnMore}
                  <ArrowRightIcon
                    size={15} className="transition-transform group-hover:translate-x-1 rtl-flip" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
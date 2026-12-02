import Link from "next/link";
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { formatStatus } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookIcon,
  ClockIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  MapPinIcon,
  SparkIcon,
} from "./icons";
import { CountryPattern } from "./illustrations";

export function SectionHeader({
  kicker,
  title,
  description,
  href,
  linkLabel,
  className,
}: {
  kicker?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div>
        {kicker && <p className="section-kicker mb-4">{kicker}</p>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-copy mt-4">{description}</p>}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-black text-ink"
        >
          {linkLabel}
          <ArrowRightIcon
            size={18}
            className="transition-transform group-hover:translate-x-1 rtl-flip"
          />
        </Link>
      )}
    </div>
  );
}

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-7">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted">
        <li>
          <Link href={localePath(locale)} className="hover:text-ink hover:underline">
            NostalgiaVerse
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-ink hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  locale,
  dictionary,
  title,
  description,
  kicker,
  icon,
  children,
  breadcrumbs,
}: {
  locale: Locale;
  dictionary: Dictionary;
  title: string;
  description: string;
  kicker?: string;
  icon?: ReactNode;
  children?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}) {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink bg-night text-[#f8efdb]">
      <div className="pixel-grid absolute inset-0 opacity-40" />
      <div className="absolute -end-24 -top-24 h-72 w-72 rounded-full bg-lavender/20 blur-3xl" />
      <div className="absolute -bottom-32 start-1/4 h-64 w-64 rounded-full bg-orange/10 blur-3xl" />
      <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {breadcrumbs && (
          <div className="[&_a]:text-[#c9bed5] [&_span]:text-[#c9bed5] [&_[aria-current=page]]:text-[#f8efdb]">
            <Breadcrumbs locale={locale} items={breadcrumbs} />
          </div>
        )}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-4xl">
            {kicker && (
              <p className="section-kicker mb-5 text-[#c9bed5]">{kicker}</p>
            )}
            <h1 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] font-black leading-[0.98] tracking-[-0.055em]">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#c9bed5] sm:text-lg">
              {description}
            </p>
            {children && <div className="mt-8">{children}</div>}
          </div>
          {icon && (
            <div className="hidden h-36 w-36 items-center justify-center rounded-[2rem] border-2 border-[#6d5688] bg-[#2b1e41] text-lavender shadow-[7px_7px_0_#0e0a18] lg:flex">
              {icon}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function EmptyState({
  title,
  description,
  href,
  linkLabel,
}: {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="retro-card-sm rounded-3xl px-6 py-12 text-center">
      <CompassIcon size={40} className="mx-auto text-muted" />
      <h2 className="mt-4 font-display text-2xl font-black tracking-tight">{title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-7 text-muted">{description}</p>
      {href && linkLabel && (
        <Link href={href} className="retro-button retro-button-secondary mt-6">
          {linkLabel}
          <ArrowRightIcon size={17} className="rtl-flip" />
        </Link>
      )}
    </div>
  );
}

export function StatusBadge({
  status,
  dictionary,
}: {
  status: string;
  dictionary: Dictionary;
}) {
  const label =
    status === "playable"
      ? dictionary.common.published
      : status === "in-development"
        ? dictionary.common.inDevelopment
        : status === "design-ready"
          ? dictionary.common.designReady
          : formatStatus(status);
  return (
    <span
      className={cn(
        "chip",
        status === "design-ready" && "chip-accent",
        status === "playable" && "border-sage bg-sage/15 text-ink",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "playable" ? "bg-sage" : "bg-orange",
        )}
      />
      {label}
    </span>
  );
}

export function CountryCard({
  country,
  locale,
  dictionary,
}: {
  country: (typeof import("@/content").countries)[number];
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <Link
      href={localePath(locale, `/countries/${country.slug}`)}
      className="retro-card-sm card-link group overflow-hidden rounded-3xl"
    >
      <div className="relative overflow-hidden border-b-2 border-ink">
        <CountryPattern code={country.code} />
        <span className="absolute start-4 top-4 rounded-xl border-2 border-ink bg-cream px-2.5 py-1 text-2xl shadow-retro-sm">
          {country.flag}
        </span>
        <span className="absolute bottom-3 end-3 rounded-lg bg-night/85 px-2.5 py-1 font-pixel text-[0.65rem] font-black tracking-widest text-[#f8efdb]">
          {country.code}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-muted">
          {country.nativeName}
        </p>
        <h3 className="mt-2 font-display text-2xl font-black tracking-[-0.035em]">
          {country.name}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
          {country.tagline}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-muted">
            {country.highlights.length} {dictionary.common.category.toLowerCase()}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-black text-ink">
            {dictionary.common.explore}
            <ArrowRightIcon
              size={16}
              className="transition-transform group-hover:translate-x-1 rtl-flip"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function DecadeCard({
  decade,
  locale,
  dictionary,
}: {
  decade: (typeof import("@/content").decades)[number];
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <Link
      href={localePath(locale, `/decades/${decade.slug}`)}
      className="retro-card-sm card-link group relative overflow-hidden rounded-3xl p-5"
    >
      <div className="absolute -end-6 -top-8 font-display text-[6rem] font-black leading-none text-lavender/15">
        {String(decade.startYear).slice(2)}
      </div>
      <div className="relative">
        <span className="chip chip-accent">
          <ClockIcon size={13} />
          {decade.label}
        </span>
        <p className="mt-5 line-clamp-4 text-sm leading-6 text-muted">
          {decade.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-black">
          {dictionary.common.explore}
          <ArrowRightIcon
            size={16}
            className="transition-transform group-hover:translate-x-1 rtl-flip"
          />
        </span>
      </div>
    </Link>
  );
}

export function GameCard({
  game,
  locale,
  dictionary,
}: {
  game: (typeof import("@/content").games)[number];
  locale: Locale;
  dictionary: Dictionary;
}) {
  const icon =
    game.family === "river-village" || game.family === "simulation" ? (
      <CompassIcon size={24} />
    ) : game.family === "traditional" || game.family === "school-desk" ? (
      <SparkIcon size={24} />
    ) : (
      <GamepadIcon size={24} />
    );
  return (
    <Link
      href={localePath(locale, `/games/${game.slug}`)}
      className="retro-card-sm card-link group flex h-full flex-col rounded-3xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink",
            game.accent === "orange" && "bg-orange/25",
            game.accent === "lavender" && "bg-lavender/30",
            game.accent === "green" && "bg-sage/25",
            game.accent === "blue" && "bg-sky/25",
          )}
        >
          {icon}
        </span>
        <StatusBadge status={game.status} dictionary={dictionary} />
      </div>
      <p className="mt-5 font-pixel text-[0.65rem] font-black uppercase tracking-[0.14em] text-muted">
        {game.family.replace("-", " ")}
      </p>
      <h3 className="mt-2 font-display text-xl font-black leading-tight tracking-[-0.025em]">
        {game.title}
      </h3>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted">
        {game.summary}
      </p>
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
        <span className="text-xs font-bold text-muted">
          {dictionary.common.phase} {game.phase}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-black">
          {dictionary.common.learnMore}
          <ArrowRightIcon
            size={15} className="transition-transform group-hover:translate-x-1 rtl-flip" />
        </span>
      </div>
    </Link>
  );
}

export function ArticleCard({
  article,
  locale,
  dictionary,
  featured = false,
}: {
  article: (typeof import("@/content").articles)[number];
  locale: Locale;
  dictionary: Dictionary;
  featured?: boolean;
}) {
  const country = countriesForCard.find((item) => item.code === article.countryCode);
  return (
    <Link
      href={localePath(locale, `/library/${article.slug}`)}
      className={cn(
        "retro-card-sm card-link group flex h-full flex-col overflow-hidden rounded-3xl",
        featured && "lg:grid lg:grid-cols-[0.85fr_1.15fr]",
      )}
    >
      <div
        className={cn(
          "relative flex min-h-40 items-end overflow-hidden border-b-2 border-ink bg-lavender/25 p-5",
          featured && "lg:min-h-full lg:border-b-0 lg:border-e-2",
        )}
      >
        <div className="dot-grid absolute inset-0 opacity-50" />
        <div className="absolute -end-5 -top-7 font-display text-[7rem] font-black leading-none text-ink/10">
          {country?.flag}
        </div>
        <span className="chip relative bg-card/90">{article.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPinIcon size={13} />
            {country?.name}
          </span>
          <span>·</span>
          <span>{article.decadeSlug.replace("-", "–")}</span>
          <span>·</span>
          <span>
            {article.readingMinutes} {dictionary.common.minuteRead}
          </span>
        </div>
        <h3
          className={cn(
            "mt-3 font-display font-black leading-tight tracking-[-0.03em]",
            featured ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted">
          {article.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-black">
          {dictionary.common.readMore}
          <ArrowRightIcon
            size={15} className="transition-transform group-hover:translate-x-1 rtl-flip" />
        </span>
      </div>
    </Link>
  );
}

const countriesForCard = [
  { code: "BD", name: "Bangladesh", flag: "🇧🇩" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰" },
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "CN", name: "China", flag: "🇨🇳" },
];

export function MemoryCard({
  memory,
  locale,
}: {
  memory: (typeof import("@/content").memories)[number];
  locale: Locale;
}) {
  const country = countriesForCard.find((item) => item.code === memory.countryCode);
  return (
    <Link
      href={localePath(locale, `/memory-wall/${memory.slug}`)}
      className="retro-card-sm card-link group flex h-full flex-col rounded-3xl p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-2xl" aria-hidden="true">
          {country?.flag}
        </span>
        <span className="chip">{memory.category}</span>
      </div>
      <blockquote className="mt-5 flex-1">
        <h3 className="font-display text-xl font-black leading-tight tracking-[-0.025em]">
          {memory.title}
        </h3>
        <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted">
          “{memory.story}”
        </p>
      </blockquote>
      <footer className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs font-bold text-muted">
        <span>{memory.displayName}</span>
        <span>{memory.decadeSlug.replace("-", "–")}</span>
      </footer>
    </Link>
  );
}

export function QuizCard({
  quiz,
  locale,
  dictionary,
}: {
  quiz: (typeof import("@/content").quizzes)[number];
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <Link
      href={localePath(locale, `/quizzes/${quiz.slug}`)}
      className="retro-card-sm card-link group flex h-full flex-col rounded-3xl p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-lavender/25">
          <BookIcon size={21} />
        </span>
        <span className="chip chip-accent">
          {quiz.questions.length} {dictionary.common.questions}
        </span>
      </div>
      <p className="mt-5 font-pixel text-[0.65rem] font-black uppercase tracking-[0.13em] text-muted">
        {quiz.category}
      </p>
      <h3 className="mt-2 font-display text-xl font-black leading-tight tracking-[-0.025em]">
        {quiz.title}
      </h3>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted">
        {quiz.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-black">
        {dictionary.common.startQuiz}
        <ArrowRightIcon
          size={15} className="transition-transform group-hover:translate-x-1 rtl-flip" />
      </span>
    </Link>
  );
}

export function InfoPill({
  children,
  icon,
}: {
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <span className="chip">
      {icon}
      {children}
    </span>
  );
}

export function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string; meta?: string }>;
}) {
  if (links.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-black tracking-tight">{title}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="retro-card-sm card-link group rounded-2xl p-4"
          >
            <p className="font-extrabold leading-snug">{link.label}</p>
            {link.meta && (
              <p className="mt-1.5 text-xs font-bold text-muted">{link.meta}</p>
            )}
            <ArrowRightIcon
              size={16} className="mt-3 transition-transform group-hover:translate-x-1 rtl-flip" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export const cardIcons = {
  globe: GlobeIcon,
  clock: ClockIcon,
  game: GamepadIcon,
  book: BookIcon,
  spark: SparkIcon,
  arrowLeft: ArrowLeftIcon,
};

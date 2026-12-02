"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import {
  BookIcon,
  ChevronDownIcon,
  CloseIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  MenuIcon,
  RiverIcon,
  SearchIcon,
} from "./icons";
import { cn } from "@/lib/utils";

export function Header({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const currentPath = stripLocale(pathname);

  useEffect(() => {
    setOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const primary = [
    {
      href: localePath(locale, "/games"),
      label: dictionary.nav.games,
      icon: GamepadIcon,
    },
    {
      href: localePath(locale, "/countries"),
      label: dictionary.nav.countries,
      icon: GlobeIcon,
    },
    {
      href: localePath(locale, "/decades"),
      label: dictionary.nav.decades,
      icon: CompassIcon,
    },
    {
      href: localePath(locale, "/quizzes"),
      label: dictionary.nav.quizzes,
      icon: BookIcon,
    },
  ];

  const exploreLinks = [
    ["/traditional-games", dictionary.nav.traditionalGames],
    ["/playground", dictionary.nav.playground],
    ["/school-life", dictionary.nav.schoolLife],
    ["/library", dictionary.nav.library],
    ["/childhood-objects", dictionary.nav.objects],
    ["/rivers-village", dictionary.nav.riversVillage],
    ["/memory-wall", dictionary.nav.memoryWall],
    ["/community", dictionary.nav.community],
    ["/premium", dictionary.nav.premium],
  ] as const;

  const isActive = (href: string) => {
    const target = stripLocale(href);
    return target === "/"
      ? currentPath === "/"
      : currentPath === target || currentPath.startsWith(`${target}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b-2 border-ink/90 bg-paper/94 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {primary.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold transition-colors",
                  isActive(item.href)
                    ? "bg-ink text-paper"
                    : "text-muted hover:bg-card hover:text-ink",
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}

          <div className="relative">
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-extrabold",
                exploreOpen ? "bg-card text-ink" : "text-muted hover:text-ink",
              )}
              aria-expanded={exploreOpen}
              aria-controls="explore-menu"
              onClick={() => setExploreOpen((value) => !value)}
            >
              {dictionary.nav.more}
              <ChevronDownIcon
                size={16}
                className={cn("transition-transform", exploreOpen && "rotate-180")}
              />
            </button>
            {exploreOpen && (
              <div
                id="explore-menu"
                className="retro-card-sm absolute end-0 top-[calc(100%+0.8rem)] grid w-[330px] grid-cols-2 gap-1 rounded-2xl p-3"
              >
                {exploreLinks.map(([path, label]) => (
                  <Link
                    key={path}
                    href={localePath(locale, path)}
                    className="rounded-xl px-3 py-2.5 text-sm font-bold text-muted hover:bg-paper hover:text-ink"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <Link
            href={localePath(locale, "/search")}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border-2 border-line text-muted hover:border-ink hover:text-ink sm:inline-flex"
            aria-label={dictionary.common.search}
          >
            <SearchIcon size={19} />
          </Link>
          <LanguageSwitcher locale={locale} label={dictionary.common.language} />
          <ThemeToggle
            label={dictionary.common.theme}
            lightLabel={dictionary.common.light}
            darkLabel={dictionary.common.dark}
          />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-card text-ink xl:hidden"
            aria-label={open ? dictionary.common.close : dictionary.common.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      </header>

      {open && (
        <div
          className="fixed inset-0 top-[76px] z-40 bg-night/55 backdrop-blur-sm xl:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            id="mobile-navigation"
            ref={menuRef}
            className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t-2 border-ink bg-paper p-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto grid max-w-3xl gap-2">
              <Link
                href={localePath(locale, "/search")}
                className="mb-2 flex items-center gap-3 rounded-2xl border-2 border-ink bg-card px-4 py-3 font-extrabold"
              >
                <SearchIcon size={20} />
                {dictionary.common.search}
              </Link>
              {[...primary, ...exploreLinks.map(([path, label]) => ({
                href: localePath(locale, path),
                label,
                icon: path === "/rivers-village" ? RiverIcon : CompassIcon,
              }))].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-extrabold",
                      isActive(item.href)
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-card text-ink",
                    )}
                  >
                    <Icon size={20} />
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href={localePath(locale, "/dashboard")}
                  className="rounded-2xl border-2 border-line bg-card px-4 py-3 text-center text-sm font-extrabold"
                >
                  {dictionary.nav.dashboard}
                </Link>
                <Link
                  href={localePath(locale, "/admin")}
                  className="rounded-2xl border-2 border-line bg-card px-4 py-3 text-center text-sm font-extrabold"
                >
                  {dictionary.nav.admin}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
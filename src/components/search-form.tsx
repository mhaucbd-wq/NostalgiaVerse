import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { SearchIcon } from "./icons";
import { cn } from "@/lib/utils";

export function SearchForm({
  locale,
  dictionary,
  defaultValue = "",
  compact = false,
  autoFocus = false,
}: {
  locale: Locale;
  dictionary: Dictionary;
  defaultValue?: string;
  compact?: boolean;
  autoFocus?: boolean;
}) {
  return (
    <form
      action={localePath(locale, "/search")}
      method="get"
      role="search"
      className={cn("relative w-full", compact ? "max-w-xl" : "max-w-3xl")}
    >
      <label htmlFor={compact ? "header-search" : "main-search"} className="sr-only">
        {dictionary.common.search}
      </label>
      <SearchIcon
        size={compact ? 19 : 23}
        className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        id={compact ? "header-search" : "main-search"}
        type="search"
        name="q"
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        placeholder={dictionary.common.searchPlaceholder}
        autoComplete="off"
        className={cn(
          "w-full rounded-2xl border-2 border-ink bg-card text-ink shadow-retro-sm placeholder:text-muted/75 focus:shadow-retro",
          compact ? "py-2.5 pe-24 ps-11 text-sm" : "py-4 pe-32 ps-13 text-base sm:text-lg",
        )}
      />
      <button
        type="submit"
        className={cn(
          "absolute end-2 top-1/2 -translate-y-1/2 rounded-xl bg-ink font-extrabold text-paper hover:bg-plum",
          compact ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm sm:px-6",
        )}
      >
        {dictionary.common.search}
      </button>
    </form>
  );
}
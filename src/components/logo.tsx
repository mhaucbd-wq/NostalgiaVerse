import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="NostalgiaVerse"
    >
      <rect x="3" y="3" width="42" height="42" rx="9" fill="currentColor" />
      <path
        d="M11 33V15h5v13h11v5H11Zm16-18h5v5h5v5h-5v5h-5v-5h-5v-5h5v-5Z"
        fill="var(--orange)"
      />
      <path d="M32 11h5v5h-5z" fill="var(--lavender)" />
      <path d="M11 37h26v3H11z" fill="var(--cream)" opacity=".9" />
    </svg>
  );
}

export function Logo({
  locale,
  href,
  compact = false,
}: {
  locale: Locale;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href ?? localePath(locale)}
      className="group inline-flex items-center gap-2.5 rounded-lg font-black tracking-[-0.04em]"
      aria-label="NostalgiaVerse home"
    >
      <LogoMark className="text-ink transition-transform duration-200 group-hover:-rotate-3" />
      {!compact && (
        <span className="text-[1.25rem] leading-none">
          Nostalgia<span className="text-orange">Verse</span>
        </span>
      )}
    </Link>
  );
}
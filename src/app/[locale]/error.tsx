"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CompassIcon } from "@/components/icons";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("NostalgiaVerse route error", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-2xl items-center px-4 py-16">
      <div className="retro-card-sm w-full rounded-[2rem] p-8 text-center sm:p-12">
        <CompassIcon size={48} className="mx-auto text-orange" />
        <p className="mt-5 font-pixel text-xs font-black uppercase tracking-[0.16em] text-muted">
          Something went wrong
        </p>
        <h1 className="mt-4 font-display text-4xl font-black tracking-[-0.045em]">
          We dropped the memory box.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-muted">
          Please try again. If the problem continues, return home and choose another
          path. No personal information is displayed in this error.
        </p>
        {error.digest && (
          <p className="mt-3 text-xs text-muted">Reference: {error.digest}</p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="retro-button">
            Try again
          </button>
          <Link href="/" className="retro-button retro-button-secondary">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

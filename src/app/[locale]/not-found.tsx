import Link from "next/link";
import { Logo } from "@/components/logo";
import { CompassIcon, ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-16 text-ink">
      <div className="retro-card-sm w-full max-w-xl rounded-[2rem] p-8 text-center sm:p-12">
        <div className="flex justify-center">
          <Logo locale="en" />
        </div>
        <CompassIcon size={52} className="mx-auto mt-8 text-orange" />
        <p className="mt-5 font-pixel text-xs font-black uppercase tracking-[0.18em] text-muted">
          404 · Lost memory
        </p>
        <h1 className="mt-4 font-display text-4xl font-black tracking-[-0.045em]">
          This page wandered off.</h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-muted">
          The page may have moved, or the address may be incomplete. Let’s get you
          back to a familiar place.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/en" className="retro-button">
            Back to home
            <ArrowRightIcon size={17} />
          </Link>
          <Link href="/en/search" className="retro-button retro-button-secondary">
            Search memories
          </Link>
        </div>
      </div>
    </main>
  );
}

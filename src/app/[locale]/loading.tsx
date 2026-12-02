export default function Loading() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8" aria-busy="true">
      <span className="sr-only">Loading NostalgiaVerse…</span>
      <div className="h-5 w-44 animate-pulse rounded-full bg-lavender/30" />
      <div className="mt-6 h-14 max-w-2xl animate-pulse rounded-2xl bg-lavender/25" />
      <div className="mt-5 h-6 max-w-xl animate-pulse rounded-full bg-lavender/20" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-64 animate-pulse rounded-3xl border-2 border-line bg-card"
          />
        ))}
      </div>
    </div>
  );
}

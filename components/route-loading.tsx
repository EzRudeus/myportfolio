export function RouteLoading() {
  return (
    <main className="pb-16 lg:pb-20">
      <section className="section-divider pt-14 pb-12 sm:pt-18 lg:pt-20">
        <div className="section-shell">
          <div className="h-4 w-36 animate-pulse rounded-full bg-white/10" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:gap-14">
            <div>
              <div className="h-6 w-52 animate-pulse rounded bg-white/10 sm:h-7 lg:h-8 lg:w-72" />
              <div className="mt-4 h-6 w-64 animate-pulse rounded bg-white/8 sm:w-80 lg:w-[28rem]" />
              <div className="mt-6 space-y-3">
                <div className="h-3 w-full animate-pulse rounded bg-white/8" />
                <div className="h-3 w-[92%] animate-pulse rounded bg-white/8" />
                <div className="h-3 w-[78%] animate-pulse rounded bg-white/8" />
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pl-8">
              <div className="space-y-4">
                <div className="h-3 w-28 animate-pulse rounded bg-white/8" />
                <div className="h-3 w-full animate-pulse rounded bg-white/8" />
                <div className="h-3 w-[86%] animate-pulse rounded bg-white/8" />
                <div className="h-3 w-[74%] animate-pulse rounded bg-white/8" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

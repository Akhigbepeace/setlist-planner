import Link from "next/link";
import BrandMark from "./components/atom/brand-mark";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-48 size-[34rem] rounded-full bg-primary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-40 size-[34rem] rounded-full bg-secondary/10 blur-[120px]"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <BrandMark />
            <span className="text-sm font-semibold tracking-wide">
              Setlist Planner
            </span>
          </Link>
          <Link
            href="/auth"
            className="rounded-lg border border-foreground/10 px-4 py-2 text-sm font-medium text-foreground/75 transition hover:border-primary/40 hover:text-primary"
          >
            Sign in
          </Link>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-semibold tracking-[0.24em] text-primary">
              YOUR MUSIC. YOUR MOMENT.
            </p>
            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl xl:text-7xl">
              Build a set
              <br />
              worth <span className="text-primary">remembering.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-foreground/55 sm:text-lg">
              Bring your songs together, find the right flow, and walk into
              every show knowing what comes next.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/auth"
                className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85"
              >
                Get started
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl border border-foreground/10 px-5 py-3 text-sm font-semibold text-foreground/75 transition hover:border-secondary/40 hover:text-secondary"
              >
                Explore the demo
              </Link>
            </div>
            <p className="mt-5 text-xs text-foreground/35">
              Demo data resets when you refresh.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 blur-xl"
            />
            <div className="relative rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-5 shadow-2xl shadow-background/30 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-foreground/10 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-secondary">
                    NEXT UP
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">
                    Friday at The Bluebird
                  </h2>
                  <p className="mt-1 text-sm text-foreground/50">
                    The Bluebird · Jan 8, 2027
                  </p>
                </div>
                <span className="rounded-full border border-secondary/25 bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
                  Ready
                </span>
              </div>
              <ol className="mt-2 divide-y divide-foreground/10">
                {[
                  ["01", "Open Road", "Mara Vale", "G"],
                  ["02", "Midnight Avenue", "The Velvet Lights", "Am"],
                  ["03", "Golden Hour", "The Paper Moons", "D"],
                ].map(([number, title, artist, key]) => (
                  <li
                    key={number}
                    className="flex items-center gap-3 py-4"
                  >
                    <span className="w-6 font-mono text-xs text-foreground/35">
                      {number}
                    </span>
                    <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                      {key}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {title}
                      </span>
                      <span className="mt-1 block truncate text-xs text-foreground/45">
                        {artist}
                      </span>
                    </span>
                    <span className="text-xs text-foreground/40">3:14</span>
                  </li>
                ))}
              </ol>
              <div className="mt-2 flex items-center justify-between border-t border-foreground/10 pt-4 text-sm">
                <span className="text-foreground/50">12 songs</span>
                <span className="font-medium text-primary">41 min</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-foreground/10 bg-background px-4 py-3 shadow-xl sm:block">
              <p className="text-xs text-foreground/45">In your library</p>
              <p className="mt-1 text-sm font-semibold">24 songs ready to play</p>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-2 border-t border-foreground/10 pt-5 text-xs text-foreground/35 sm:flex-row sm:justify-between">
          <span>Setlist Planner</span>
          <span>A little more ready for the next encore.</span>
        </footer>
      </div>
    </main>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-60 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -right-36 h-[34rem] w-[34rem] rounded-full bg-secondary/10 blur-[120px]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-7 sm:px-8 sm:py-9">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Setlist Planner home"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-background shadow-lg shadow-primary/10">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-5"
              >
                <path
                  d="M9 18V5l12-2v13M9 18c0 1.1-1.6 2-3.5 2S2 19.1 2 18s1.6-2 3.5-2S9 16.9 9 18Zm12-2c0 1.1-1.6 2-3.5 2S14 17.1 14 16s1.6-2 3.5-2 3.5.9 3.5 2ZM9 9l12-2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-wide sm:text-base">
              Setlist Planner
            </span>
          </Link>
          <span className="hidden text-xs font-medium tracking-[0.18em] text-foreground/40 sm:block">
            YOUR MUSIC. YOUR MOMENT.
          </span>
        </header>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          <section className="hidden max-w-xl lg:block">
            <p className="mb-5 text-xs font-semibold tracking-[0.24em] text-primary">
              MAKE EVERY SET COUNT
            </p>
            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.04em] xl:text-6xl">
              Your next great
              <br />
              set starts <span className="text-primary">here.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-foreground/55">
              Keep your songs in order, shape the flow, and get ready for the
              moments that matter.
            </p>
            <div className="mt-10 flex items-center gap-3 text-sm text-foreground/45">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="size-8 rounded-full border-2 border-background bg-primary/80" />
                <span className="size-8 rounded-full border-2 border-background bg-secondary/80" />
                <span className="size-8 rounded-full border-2 border-background bg-primary/50" />
              </span>
              <span>Built for the music you make.</span>
            </div>
          </section>

          <main className="w-full">{children}</main>
        </div>

        <footer className="text-center text-xs text-foreground/30 lg:text-left">
          A little more ready for the next encore.
        </footer>
      </div>
    </div>
  );
}

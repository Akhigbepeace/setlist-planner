import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import BrandMark from "../components/atom/brand-mark";
import PrimaryNavigation from "./primary-navigation";
import { DemoDataProvider } from "./demo-data";

type AuthenticatedLayoutProps = {
  children: ReactNode;
};

export default function AuthenticatedLayout({
  children,
}: AuthenticatedLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-foreground/10 bg-background/70 px-5 py-6 md:flex">
        <Link href="/dashboard" className="flex items-center gap-3">
          <BrandMark />
          <span className="text-sm font-semibold tracking-wide">
            Setlist Planner
          </span>
        </Link>

        <p className="mb-3 mt-10 px-3 text-[11px] font-semibold tracking-[0.2em] text-foreground/40">
          WORKSPACE
        </p>
        <Suspense fallback={<div className="h-10" />}>
          <PrimaryNavigation />
        </Suspense>

        <div className="mt-auto rounded-xl border border-foreground/10 bg-foreground/3 p-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary">
            MAKE EVERY SET COUNT
          </p>
          <p className="mt-2 text-sm leading-6 text-foreground/55">
            Your music, your moment. Keep the next great set close at hand.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex min-h-16 items-center justify-between border-b border-foreground/10 px-5 sm:px-8 lg:px-10">
          <Link href="/dashboard" className="flex items-center gap-3 md:hidden">
            <BrandMark />
            <span className="text-sm font-semibold tracking-wide">
              Setlist Planner
            </span>
          </Link>
          <div className="hidden text-sm font-medium text-foreground/65 md:block">
            Your workspace
          </div>
          <div className="hidden rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1.5 text-xs font-medium text-secondary sm:block">
            Demo mode <span className="text-secondary/60">·</span> resets on
            refresh
          </div>
          <div className="md:hidden">
            <Suspense fallback={<div className="h-10 w-32" />}>
              <PrimaryNavigation />
            </Suspense>
          </div>
        </header>

        <main className="w-full flex-1 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <div className="mx-auto w-full max-w-7xl">
            <DemoDataProvider>{children}</DemoDataProvider>
          </div>
        </main>

        <footer className="border-t border-foreground/10 px-5 py-4 text-center text-xs text-foreground/35 sm:px-8 lg:px-10">
          Setlist Planner <span aria-hidden="true">·</span> Your music, your
          moment.
        </footer>
      </div>
    </div>
  );
}

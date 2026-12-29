"use client";

import Link from "next/link";
import { formatDuration, formatShowDate, useDemoData } from "../demo-data";

export default function DashboardPage() {
  const { setlists, songs } = useDemoData();
  const upcomingSetlists = [...setlists]
    .sort((a, b) => a.date.localeCompare(b.date));
  const nextShow = upcomingSetlists[0];
  const readyCount = setlists.filter((setlist) => setlist.status === "Ready").length;
  const upcomingSongs =
    nextShow?.songIds.reduce((total, id) => {
      return total + (songs.find((song) => song.id === id)?.durationSeconds ?? 0);
    }, 0) ?? 0;

  return (
    <div className="space-y-9">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-primary">
            YOUR MUSIC, YOUR MOMENT
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome to your workspace
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/55">
            Get the next show in order, from the first song to the encore.
          </p>
        </div>
        <Link
          href="/setlists/new"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85"
        >
          <span aria-hidden="true" className="text-lg leading-none">+</span>
          Create a setlist
        </Link>
      </section>

      <section
        aria-label="Workspace overview"
        className="grid gap-4 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-5">
          <p className="text-sm text-foreground/50">Planned shows</p>
          <p className="mt-3 text-3xl font-semibold">{upcomingSetlists.length}</p>
          <p className="mt-1 text-xs text-foreground/40">On your calendar</p>
        </div>
        <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-5">
          <p className="text-sm text-foreground/50">Ready to play</p>
          <p className="mt-3 text-3xl font-semibold">{readyCount}</p>
          <p className="mt-1 text-xs text-foreground/40">Setlists marked ready</p>
        </div>
        <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-5">
          <p className="text-sm text-foreground/50">Song library</p>
          <p className="mt-3 text-3xl font-semibold">{songs.length}</p>
          <p className="mt-1 text-xs text-foreground/40">Songs at your fingertips</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03]">
          <div className="flex items-center justify-between border-b border-foreground/10 px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-primary">
                UP NEXT
              </p>
              <h2 className="mt-1 text-lg font-semibold">Your next show</h2>
            </div>
            <Link
              href="/setlists"
              className="text-sm font-medium text-foreground/50 transition hover:text-primary"
            >
              All setlists
            </Link>
          </div>

          {nextShow ? (
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-2xl font-semibold">{nextShow.title}</p>
                  <p className="mt-2 text-sm text-foreground/55">
                    {nextShow.venue} <span aria-hidden="true">·</span>{" "}
                    {formatShowDate(nextShow.date)}
                  </p>
                </div>
                <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {nextShow.status}
                </span>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-foreground/10 pt-5 text-sm text-foreground/55">
                <span>{nextShow.songIds.length} songs</span>
                <span>{formatDuration(upcomingSongs)} total runtime</span>
              </div>
              <Link
                href={`/setlists/${nextShow.id}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-secondary"
              >
                Open setlist <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="font-medium">No shows coming up yet</p>
              <p className="mt-2 text-sm text-foreground/50">
                Create a setlist to start planning your next one.
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-secondary">
                KEEP IT MOVING
              </p>
              <h2 className="mt-1 text-lg font-semibold">Recent setlists</h2>
            </div>
            <Link
              href="/setlists"
              aria-label="View all setlists"
              className="grid size-9 place-items-center rounded-lg border border-foreground/10 text-foreground/60 transition hover:border-primary/30 hover:text-primary"
            >
              →
            </Link>
          </div>
          <div className="mt-5 divide-y divide-foreground/10">
            {setlists.slice(-3).reverse().map((setlist) => (
              <Link
                key={setlist.id}
                href={`/setlists/${setlist.id}`}
                className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {setlist.title}
                  </span>
                  <span className="mt-1 block text-xs text-foreground/45">
                    {formatShowDate(setlist.date)} · {setlist.songIds.length} songs
                  </span>
                </span>
                <span className="shrink-0 text-foreground/35" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
            {setlists.length === 0 && (
              <p className="py-4 text-sm text-foreground/50">
                Your new setlists will show up here.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-secondary/20 bg-secondary/5 p-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="font-semibold">Need to add a song first?</h2>
          <p className="mt-1 text-sm text-foreground/50">
            Keep your song library ready for your next set.
          </p>
        </div>
        <Link
          href="/songs"
          className="shrink-0 rounded-xl border border-secondary/30 px-4 py-2.5 text-sm font-semibold text-secondary transition hover:bg-secondary/10"
        >
          Open song library
        </Link>
      </section>
    </div>
  );
}
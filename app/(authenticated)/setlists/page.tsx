"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatShowDate, useDemoData, type SetlistStatus } from "../demo-data";

type Filter = "All" | SetlistStatus;

export default function SetlistsPage() {
  const { setlists } = useDemoData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const visibleSetlists = useMemo(() => {
    const search = query.trim().toLowerCase();
    return setlists
      .filter((setlist) => filter === "All" || setlist.status === filter)
      .filter(
        (setlist) =>
          !search ||
          setlist.title.toLowerCase().includes(search) ||
          setlist.venue.toLowerCase().includes(search),
      )
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filter, query, setlists]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-primary">
            YOUR SHOWS
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Setlists
          </h1>
          <p className="mt-3 text-sm leading-6 text-foreground/55">
            Build the flow of every show, one song at a time.
          </p>
        </div>
        <Link
          href="/setlists/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            +
          </span>
          New setlist
        </Link>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-sm">
            <span className="sr-only">Search setlists</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground/40"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m16 16 4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or venue"
              className="w-full rounded-xl border border-foreground/10 bg-foreground/3 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-foreground/35 focus:border-primary/50"
            />
          </label>
          <div
            className="flex items-center gap-2"
            aria-label="Filter by status"
          >
            {(["All", "Draft", "Ready"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === value
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/50 hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        {visibleSetlists.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {visibleSetlists.map((setlist) => (
              <Link
                key={setlist.id}
                href={`/setlists/${setlist.id}`}
                className="group rounded-2xl border border-foreground/10 bg-foreground/3 p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-foreground/5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold transition group-hover:text-primary">
                      {setlist.title}
                    </h2>
                    <p className="mt-1 text-sm text-foreground/50">
                      {setlist.venue} <span aria-hidden="true">·</span>{" "}
                      {formatShowDate(setlist.date)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                      setlist.status === "Ready"
                        ? "border border-secondary/25 bg-secondary/10 text-secondary"
                        : "border border-primary/25 bg-primary/10 text-primary"
                    }`}
                  >
                    {setlist.status}
                  </span>
                </div>
                {setlist.notes && (
                  <p className="mt-5 line-clamp-2 text-sm leading-6 text-foreground/45">
                    {setlist.notes}
                  </p>
                )}
                <div className="mt-6 flex items-center justify-between border-t border-foreground/10 pt-4 text-sm">
                  <span className="text-foreground/50">
                    {setlist.songIds.length}{" "}
                    {setlist.songIds.length === 1 ? "song" : "songs"}
                  </span>
                  <span className="font-medium text-primary">
                    Open setlist →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground/15 bg-foreground/2 px-5 py-14 text-center">
            <p className="text-lg font-semibold">
              {setlists.length
                ? "No setlists match that search"
                : "Your first set starts here"}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground/50">
              {setlists.length
                ? "Try another name, venue, or status filter."
                : "Create a setlist to plan the songs and the shape of your next show."}
            </p>
            {!setlists.length && (
              <Link
                href="/setlists/new"
                className="mt-5 inline-flex rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-background"
              >
                Create a setlist
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

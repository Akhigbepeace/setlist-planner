"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { formatDuration, useDemoData } from "../demo-data";

const fieldClassName =
  "mt-2 block w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/30 focus:border-primary/60 focus:ring-2 focus:ring-primary/10";

export default function SongsPage() {
  const { songs, setlists, addSong } = useDemoData();
  const [query, setQuery] = useState("");
  const [isAddingSong, setIsAddingSong] = useState(false);
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [key, setKey] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("3.5");

  const visibleSongs = useMemo(() => {
    const search = query.trim().toLowerCase();
    return songs
      .filter(
        (song) =>
          !search ||
          song.title.toLowerCase().includes(search) ||
          song.artist.toLowerCase().includes(search),
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [query, songs]);

  function handleAddSong(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addSong({
      title: title.trim(),
      artist: artist.trim(),
      key: key.trim() || "—",
      durationSeconds: Math.round(Number(durationMinutes) * 60),
    });
    setTitle("");
    setArtist("");
    setKey("");
    setDurationMinutes("3.5");
    setIsAddingSong(false);
    setMessage("Song added to your demo library.");
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-secondary">
            THE SONGBOOK
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Song library
          </h1>
          <p className="mt-3 text-sm leading-6 text-foreground/55">
            Your songs, ready to find their place in a set.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsAddingSong((isOpen) => !isOpen);
            setMessage("");
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85"
        >
          <span aria-hidden="true" className="text-lg leading-none">+</span>
          Add a song
        </button>
      </section>

      {message && (
        <p
          role="status"
          className="rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-sm text-secondary"
        >
          {message} Changes reset on refresh.
        </p>
      )}

      {isAddingSong && (
        <section className="rounded-2xl border border-primary/20 bg-primary/[0.03] p-5 sm:p-7">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">Add a song</h2>
            <p className="mt-1 text-sm text-foreground/50">
              Fill in the basics. You can use this song in any setlist.
            </p>
          </div>
          <form onSubmit={handleAddSong} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-foreground/75">
                Song title
                <input
                  autoFocus
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Song title"
                  required
                  maxLength={100}
                  className={fieldClassName}
                />
              </label>
              <label className="text-sm font-medium text-foreground/75">
                Artist
                <input
                  value={artist}
                  onChange={(event) => setArtist(event.target.value)}
                  placeholder="Artist or band"
                  required
                  maxLength={100}
                  className={fieldClassName}
                />
              </label>
              <label className="text-sm font-medium text-foreground/75">
                Key <span className="font-normal text-foreground/40">· optional</span>
                <input
                  value={key}
                  onChange={(event) => setKey(event.target.value)}
                  placeholder="e.g. Am"
                  maxLength={8}
                  className={fieldClassName}
                />
              </label>
              <label className="text-sm font-medium text-foreground/75">
                Duration (minutes)
                <input
                  type="number"
                  inputMode="decimal"
                  min="0.25"
                  max="30"
                  step="0.25"
                  value={durationMinutes}
                  onChange={(event) => setDurationMinutes(event.target.value)}
                  required
                  className={fieldClassName}
                />
              </label>
            </div>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsAddingSong(false)}
                className="rounded-xl border border-foreground/10 px-5 py-3 text-sm font-semibold text-foreground/70 transition hover:bg-foreground/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85"
              >
                Save song
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">All songs</h2>
            <p className="mt-1 text-xs text-foreground/45">
              {songs.length} songs in your library
            </p>
          </div>
          <label className="block w-full sm:max-w-sm">
            <span className="sr-only">Search songs or artists</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search songs or artists"
              className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3 text-sm outline-none transition placeholder:text-foreground/35 focus:border-primary/50"
            />
          </label>
        </div>

        <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03]">
          <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_90px_100px] gap-4 border-b border-foreground/10 px-5 py-3 text-[11px] font-semibold tracking-[0.15em] text-foreground/40 sm:grid sm:px-6">
            <span>SONG</span>
            <span>ARTIST</span>
            <span>KEY</span>
            <span className="text-right">LENGTH</span>
          </div>
          {visibleSongs.length ? (
            <ul className="divide-y divide-foreground/10">
              {visibleSongs.map((song) => {
                const usedIn = setlists.filter((setlist) =>
                  setlist.songIds.includes(song.id),
                ).length;

                return (
                  <li
                    key={song.id}
                    className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_90px_100px] sm:items-center sm:gap-4 sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary/10 text-xs font-semibold text-secondary">
                        {song.key}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {song.title}
                        </span>
                        <span className="mt-1 block text-xs text-foreground/45 sm:hidden">
                          {song.artist} · {formatDuration(song.durationSeconds)}
                        </span>
                        <span className="mt-1 block text-[11px] text-foreground/35">
                          In {usedIn} {usedIn === 1 ? "setlist" : "setlists"}
                        </span>
                      </span>
                    </div>
                    <span className="hidden truncate text-sm text-foreground/55 sm:block">
                      {song.artist}
                    </span>
                    <span className="hidden text-sm text-foreground/55 sm:block">
                      {song.key}
                    </span>
                    <span className="hidden text-right text-sm text-foreground/55 sm:block">
                      {formatDuration(song.durationSeconds)}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="font-medium">No songs found</p>
              <p className="mt-2 text-sm text-foreground/50">
                Try another search or add a new song to the library.
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="text-xs text-foreground/35">
        Demo library only · Changes reset on refresh.{" "}
        <Link href="/setlists" className="text-secondary hover:text-primary">
          Back to setlists
        </Link>
      </p>
    </div>
  );
}

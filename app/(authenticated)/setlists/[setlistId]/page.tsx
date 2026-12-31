"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { formatDuration, formatShowDate, useDemoData } from "../../demo-data";

function SetlistDetailContent() {
  const { setlistId } = useParams<{ setlistId: string }>();
  const { songs, setlists, addSongToSetlist, removeSongFromSetlist, moveSong } =
    useDemoData();
  const [selectedSongId, setSelectedSongId] = useState("");
  const setlist = setlists.find((item) => item.id === setlistId);

  if (!setlist) {
    return (
      <div className="rounded-2xl border border-foreground/10 bg-foreground/3 p-8 text-center">
        <h1 className="text-xl font-semibold">Setlist not found</h1>
        <p className="mt-2 text-sm text-foreground/55">
          This demo setlist may have been cleared.
        </p>
        <Link
          href="/setlists"
          className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-background"
        >
          Back to setlists
        </Link>
      </div>
    );
  }

  const setlistSongs = setlist.songIds
    .map((id) => songs.find((song) => song.id === id))
    .filter((song) => song !== undefined);
  const totalSeconds = setlistSongs.reduce(
    (total, song) => total + song.durationSeconds,
    0,
  );
  const availableSongs = songs.filter(
    (song) => !setlist.songIds.includes(song.id),
  );

  function handleAddSong(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSongId) return;
    addSongToSetlist(setlistId, selectedSongId);
    setSelectedSongId("");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <Link
          href="/setlists"
          className="text-sm font-medium text-foreground/50 transition hover:text-primary"
        >
          ← All setlists
        </Link>
        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-primary">
              {setlist.venue} <span aria-hidden="true">·</span>{" "}
              {formatShowDate(setlist.date)}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {setlist.title}
              </h1>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  setlist.status === "Ready"
                    ? "border border-secondary/25 bg-secondary/10 text-secondary"
                    : "border border-primary/25 bg-primary/10 text-primary"
                }`}
              >
                {setlist.status}
              </span>
            </div>
            <p className="mt-3 text-sm text-foreground/50">
              Arrange the songs in the order you want to play them.
            </p>
          </div>
          <Link
            href={`/setlists/${setlist.id}/edit`}
            className="inline-flex items-center justify-center rounded-xl border border-foreground/10 px-4 py-2.5 text-sm font-semibold text-foreground/75 transition hover:border-primary/30 hover:text-primary"
          >
            Edit details
          </Link>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/3">
          <div className="flex items-center justify-between border-b border-foreground/10 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold">Set order</h2>
              <p className="mt-1 text-xs text-foreground/45">
                {setlistSongs.length} songs <span aria-hidden="true">·</span>{" "}
                {formatDuration(totalSeconds)}
              </p>
            </div>
            <span className="text-xs font-medium tracking-wide text-foreground/40">
              DRAG-FREE REORDER
            </span>
          </div>

          {setlistSongs.length ? (
            <ol className="divide-y divide-foreground/10">
              {setlistSongs.map((song, index) => (
                <li
                  key={song.id}
                  className="flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6"
                >
                  <span className="w-7 shrink-0 text-center font-mono text-xs text-foreground/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                    {song.key}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {song.title}
                    </span>
                    <span className="mt-1 block truncate text-xs text-foreground/45">
                      {song.artist}
                    </span>
                  </span>
                  <span className="hidden text-xs text-foreground/40 sm:block">
                    {formatDuration(song.durationSeconds)}
                  </span>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Move ${song.title} up`}
                      disabled={index === 0}
                      onClick={() => moveSong(setlist.id, index, -1)}
                      className="grid size-8 place-items-center rounded-md text-foreground/50 transition hover:bg-foreground/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${song.title} down`}
                      disabled={index === setlistSongs.length - 1}
                      onClick={() => moveSong(setlist.id, index, 1)}
                      className="grid size-8 place-items-center rounded-md text-foreground/50 transition hover:bg-foreground/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${song.title} from setlist`}
                      onClick={() => removeSongFromSetlist(setlist.id, song.id)}
                      className="grid size-8 place-items-center rounded-md text-foreground/35 transition hover:bg-secondary/10 hover:text-secondary"
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="px-5 py-10 text-center">
              <p className="font-medium">
                Your setlist is waiting for its first song
              </p>
              <p className="mt-2 text-sm text-foreground/50">
                Add a song from your library using the panel alongside.
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-foreground/10 bg-foreground/3 p-5">
            <h2 className="font-semibold">Add from your library</h2>
            <p className="mt-1 text-sm leading-6 text-foreground/50">
              Pick a song, then move it into the right spot.
            </p>
            <form onSubmit={handleAddSong} className="mt-5 space-y-3">
              <label className="block text-xs font-medium text-foreground/60">
                Choose a song
                <select
                  value={selectedSongId}
                  onChange={(event) => setSelectedSongId(event.target.value)}
                  className="mt-2 block w-full rounded-lg border border-foreground/10 bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  disabled={availableSongs.length === 0}
                >
                  <option value="">
                    {availableSongs.length
                      ? "Select a song"
                      : "All songs added"}
                  </option>
                  {availableSongs.map((song) => (
                    <option key={song.id} value={song.id}>
                      {song.title} — {song.artist}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                disabled={!selectedSongId}
                className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background transition hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Add song to set
              </button>
            </form>
            <Link
              href="/songs"
              className="mt-4 inline-flex text-sm font-medium text-secondary transition hover:text-primary"
            >
              Manage song library →
            </Link>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-foreground/3 p-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-foreground/40">
              SHOW NOTES
            </p>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-foreground/65">
              {setlist.notes ||
                "No notes yet. Add a reminder when editing your setlist details."}
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default function SetlistDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl animate-pulse space-y-5">
          <div className="h-5 w-28 rounded bg-foreground/10" />
          <div className="h-12 w-2/3 rounded bg-foreground/10" />
          <div className="h-72 rounded-2xl bg-foreground/5" />
        </div>
      }
    >
      <SetlistDetailContent />
    </Suspense>
  );
}

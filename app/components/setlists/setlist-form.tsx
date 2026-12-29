"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useDemoData, type SetlistStatus } from "../../(authenticated)/demo-data";

const fieldClassName =
  "mt-2 block w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/30 focus:border-primary/60 focus:ring-2 focus:ring-primary/10";

export default function SetlistForm({ setlistId }: { setlistId?: string }) {
  const router = useRouter();
  const { setlists, createSetlist, updateSetlist } = useDemoData();
  const existingSetlist = setlistId
    ? setlists.find((setlist) => setlist.id === setlistId)
    : undefined;
  const [title, setTitle] = useState(existingSetlist?.title ?? "");
  const [venue, setVenue] = useState(existingSetlist?.venue ?? "");
  const [date, setDate] = useState(existingSetlist?.date ?? "");
  const [status, setStatus] = useState<SetlistStatus>(
    existingSetlist?.status ?? "Draft",
  );
  const [notes, setNotes] = useState(existingSetlist?.notes ?? "");

  if (setlistId && !existingSetlist) {
    return (
      <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-8 text-center">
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const draft = {
      title: title.trim(),
      venue: venue.trim(),
      date,
      status,
      notes: notes.trim(),
    };

    if (existingSetlist) {
      updateSetlist(existingSetlist.id, draft);
      router.push(`/setlists/${existingSetlist.id}`);
      return;
    }

    const newId = createSetlist(draft);
    router.push(`/setlists/${newId}`);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <Link
          href={existingSetlist ? `/setlists/${existingSetlist.id}` : "/setlists"}
          className="text-sm font-medium text-foreground/50 transition hover:text-primary"
        >
          ← {existingSetlist ? "Back to setlist" : "All setlists"}
        </Link>
        <p className="mb-2 mt-7 text-xs font-semibold tracking-[0.2em] text-primary">
          {existingSetlist ? "SETLIST DETAILS" : "NEW SETLIST"}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {existingSetlist ? "Edit your setlist" : "Plan a new set"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-foreground/55">
          Add the show details now. You can arrange your songs on the next step.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-5 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-foreground/80 sm:col-span-2">
            Setlist name
            <input
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Friday night at The Bluebird"
              required
              maxLength={80}
              className={fieldClassName}
            />
          </label>

          <label className="text-sm font-medium text-foreground/80">
            Venue
            <input
              name="venue"
              value={venue}
              onChange={(event) => setVenue(event.target.value)}
              placeholder="Where are you playing?"
              required
              maxLength={80}
              className={fieldClassName}
            />
          </label>

          <label className="text-sm font-medium text-foreground/80">
            Show date
            <input
              name="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
              className={fieldClassName}
            />
          </label>

          <label className="text-sm font-medium text-foreground/80 sm:col-span-2">
            Status
            <select
              name="status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as SetlistStatus)
              }
              className={fieldClassName}
            >
              <option value="Draft">Draft</option>
              <option value="Ready">Ready to play</option>
            </select>
          </label>

          <label className="text-sm font-medium text-foreground/80 sm:col-span-2">
            Notes <span className="font-normal text-foreground/40">· optional</span>
            <textarea
              name="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Anything to remember for this show?"
              rows={4}
              maxLength={500}
              className={fieldClassName}
            />
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-foreground/10 pt-5 sm:flex-row sm:justify-end">
          <Link
            href={existingSetlist ? `/setlists/${existingSetlist.id}` : "/setlists"}
            className="inline-flex items-center justify-center rounded-xl border border-foreground/10 px-5 py-3 text-sm font-semibold text-foreground/70 transition hover:bg-foreground/5"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {existingSetlist ? "Save changes" : "Create setlist"}
          </button>
        </div>
      </form>
    </div>
  );
}

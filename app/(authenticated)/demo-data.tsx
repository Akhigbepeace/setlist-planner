"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type Song = {
  id: string;
  title: string;
  artist: string;
  key: string;
  durationSeconds: number;
};

export type SetlistStatus = "Draft" | "Ready";

export type Setlist = {
  id: string;
  title: string;
  venue: string;
  date: string;
  status: SetlistStatus;
  notes: string;
  songIds: string[];
};

export type SetlistDraft = Omit<Setlist, "id" | "songIds">;
export type SongDraft = Omit<Song, "id">;

const initialSongs: Song[] = [
  {
    id: "song-midnight-avenue",
    title: "Midnight Avenue",
    artist: "The Velvet Lights",
    key: "Am",
    durationSeconds: 228,
  },
  {
    id: "song-open-road",
    title: "Open Road",
    artist: "Mara Vale",
    key: "G",
    durationSeconds: 194,
  },
  {
    id: "song-golden-hour",
    title: "Golden Hour",
    artist: "The Paper Moons",
    key: "D",
    durationSeconds: 246,
  },
  {
    id: "song-little-louder",
    title: "A Little Louder",
    artist: "Juniper",
    key: "C",
    durationSeconds: 211,
  },
  {
    id: "song-northern-lights",
    title: "Northern Lights",
    artist: "Calder",
    key: "Em",
    durationSeconds: 263,
  },
  {
    id: "song-stay-a-while",
    title: "Stay a While",
    artist: "Mara Vale",
    key: "F",
    durationSeconds: 202,
  },
  {
    id: "song-bluebird",
    title: "Bluebird",
    artist: "The Velvet Lights",
    key: "E",
    durationSeconds: 185,
  },
  {
    id: "song-after-rain",
    title: "After the Rain",
    artist: "Calder",
    key: "Bm",
    durationSeconds: 237,
  },
];

const initialSetlists: Setlist[] = [
  {
    id: "setlist-bluebird-friday",
    title: "Friday at The Bluebird",
    venue: "The Bluebird",
    date: "2027-01-08",
    status: "Ready",
    notes: "Keep the first few songs upbeat.",
    songIds: [
      "song-open-road",
      "song-midnight-avenue",
      "song-golden-hour",
      "song-little-louder",
    ],
  },
  {
    id: "setlist-acoustic-room",
    title: "Acoustic Room",
    venue: "Studio 7",
    date: "2027-01-16",
    status: "Draft",
    notes: "Stripped-back versions, one short encore.",
    songIds: [
      "song-stay-a-while",
      "song-northern-lights",
      "song-after-rain",
    ],
  },
];

type DemoDataValue = {
  songs: Song[];
  setlists: Setlist[];
  createSetlist: (draft: SetlistDraft) => string;
  updateSetlist: (id: string, draft: SetlistDraft) => void;
  deleteSetlist: (id: string) => void;
  addSong: (draft: SongDraft) => string;
  addSongToSetlist: (setlistId: string, songId: string) => void;
  removeSongFromSetlist: (setlistId: string, songId: string) => void;
  moveSong: (setlistId: string, index: number, direction: -1 | 1) => void;
};

const DemoDataContext = createContext<DemoDataValue | null>(null);

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [songs, setSongs] = useState(initialSongs);
  const [setlists, setSetlists] = useState(initialSetlists);

  function createSetlist(draft: SetlistDraft) {
    const id = crypto.randomUUID();
    setSetlists((current) => [...current, { ...draft, id, songIds: [] }]);
    return id;
  }

  function updateSetlist(id: string, draft: SetlistDraft) {
    setSetlists((current) =>
      current.map((setlist) => (setlist.id === id ? { ...setlist, ...draft } : setlist)),
    );
  }

  function deleteSetlist(id: string) {
    setSetlists((current) => current.filter((setlist) => setlist.id !== id));
  }

  function addSong(draft: SongDraft) {
    const id = crypto.randomUUID();
    setSongs((current) => [...current, { ...draft, id }]);
    return id;
  }

  function addSongToSetlist(setlistId: string, songId: string) {
    setSetlists((current) =>
      current.map((setlist) =>
        setlist.id === setlistId && !setlist.songIds.includes(songId)
          ? { ...setlist, songIds: [...setlist.songIds, songId] }
          : setlist,
      ),
    );
  }

  function removeSongFromSetlist(setlistId: string, songId: string) {
    setSetlists((current) =>
      current.map((setlist) =>
        setlist.id === setlistId
          ? {
              ...setlist,
              songIds: setlist.songIds.filter((currentId) => currentId !== songId),
            }
          : setlist,
      ),
    );
  }

  function moveSong(setlistId: string, index: number, direction: -1 | 1) {
    setSetlists((current) =>
      current.map((setlist) => {
        if (
          setlist.id !== setlistId ||
          index + direction < 0 ||
          index + direction >= setlist.songIds.length
        ) {
          return setlist;
        }

        const songIds = [...setlist.songIds];
        [songIds[index], songIds[index + direction]] = [
          songIds[index + direction],
          songIds[index],
        ];
        return { ...setlist, songIds };
      }),
    );
  }

  return (
    <DemoDataContext.Provider
      value={{
        songs,
        setlists,
        createSetlist,
        updateSetlist,
        deleteSetlist,
        addSong,
        addSongToSetlist,
        removeSongFromSetlist,
        moveSong,
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

export function useDemoData() {
  const value = useContext(DemoDataContext);
  if (!value) {
    throw new Error("useDemoData must be used inside DemoDataProvider.");
  }
  return value;
}

export function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function formatShowDate(date: string) {
  if (!date) return "Date to be announced";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

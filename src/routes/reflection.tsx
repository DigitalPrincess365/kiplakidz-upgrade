import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MuseFigure } from "@/components/atelier/MuseFigure";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { formatDate } from "@/lib/chronicle";
import type { Outfit } from "@/lib/wardrobe";

export const Route = createFileRoute("/reflection")({
  component: Reflection,
  head: () => ({
    meta: [
      { title: "The Reflection — about this archive" },
      {
        name: "description",
        content:
          "Why this site exists: a note on keeping a diary in public, the muse behind the Atelier, and a place to leave a note of your own.",
      },
      { property: "og:title", content: "The Reflection" },
      { property: "og:description", content: "The why behind Bald American Princess." },
      { property: "og:type", content: "website" },
    ],
  }),
});

const REFLECTION_OUTFIT: Outfit = {
  looks: "corset-pleats",
  layers: null,
  adornments: "pearl-drops",
  headwear: null,
  shoes: "satin-slippers",
};

type Note = { id: string; name: string; message: string; date: string };
const NOTES_KEY = "radiant:notes:v1";

function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(NOTES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setNotes(parsed as Note[]);
    } catch {
      setNotes([]);
    }
  }, []);

  const addNote = (note: Note) => {
    const next = [note, ...notes];
    setNotes(next);
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable — the note still shows for this visit */
    }
  };

  return { notes, addNote };
}

function Reflection() {
  const { notes, addNote } = useNotes();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [left, setLeft] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    addNote({
      id: `note-${Date.now()}`,
      name: name.trim() || "Anonymous",
      message: message.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setName("");
    setMessage("");
    setLeft(true);
  };

  return (
    <main className="pt-28 md:pt-36">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="label text-obsidian/40">View C — The Reflection</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,8vw,7rem)]">The Reflection</h1>
        </div>
      </section>

      <section className="px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative flex h-[64vh] items-end justify-center overflow-hidden bg-[linear-gradient(180deg,#fdf1f0_0%,#f9d8d6_100%)]">
            <div className="absolute bottom-0 left-1/2 h-[46vh] w-[46vh] -translate-x-1/2 rounded-full bg-white/40 blur-lg" />
            <MuseFigure
              outfit={REFLECTION_OUTFIT}
              className="relative h-full aspect-[6/11]"
              breathing
            />
          </div>

          <div className="space-y-8">
            <Reveal>
              <p className="display text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.2]">
                I started keeping this because the good days kept going unrecorded.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="max-w-2xl space-y-5 leading-relaxed text-obsidian/70">
                <p>
                  There is a particular kind of photograph from the early 2010s — slightly
                  overexposed, square, taken because the light was doing something worth mentioning.
                  This site is built for those. Not for the highlight reel; for the Tuesday flowers
                  and the second cup of coffee.
                </p>
                <p>
                  The Atelier came later. I wanted a place to style the same woman over and over
                  without asking her to move — a muse with a shaved head and a patient expression,
                  who lets me try a corset against a silk kimono at eleven at night. It is a game
                  only in the sense that a fitting is a game.
                </p>
                <p>
                  Everything here is kept by hand. Nothing is optimised, recommended, or ranked.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <dl className="grid gap-x-8 gap-y-6 border-t border-obsidian/10 pt-7 sm:grid-cols-2">
                {[
                  ["Based", "Between two cities, badly"],
                  ["Working", "Slowly, on purpose"],
                  ["Reading", "Three books at once"],
                  ["Collecting", "Silk, receipts, small stones"],
                ].map(([term, detail]) => (
                  <div key={term}>
                    <dt className="label text-obsidian/40">{term}</dt>
                    <dd className="mt-2 font-serif text-lg italic">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-petal-soft px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <p className="label text-obsidian/40">The guestbook</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)]">Leave a note</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-obsidian/65">
              The old web had guestbooks. Write something small — a hello, a memory of your own, a
              complaint about the weather.
            </p>
            <p className="mt-4 text-xs text-obsidian/40">Notes are kept in this browser.</p>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="note-name" className="label text-obsidian/45">
                  Your name
                </label>
                <input
                  id="note-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Optional"
                  className="mt-3 w-full border-b border-obsidian/20 bg-transparent pb-2 text-base placeholder:text-obsidian/30 focus:border-obsidian focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="note-message" className="label text-obsidian/45">
                  Your note
                </label>
                <textarea
                  id="note-message"
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    setLeft(false);
                  }}
                  rows={3}
                  placeholder="Say hello…"
                  className="mt-3 w-full resize-none border-b border-obsidian/20 bg-transparent pb-3 font-serif text-xl leading-snug placeholder:text-obsidian/25 focus:border-obsidian focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  className="label border border-obsidian bg-obsidian px-7 py-4 text-white transition-opacity hover:opacity-80"
                >
                  Sign the book
                </button>
                {left && (
                  <p className="font-serif text-sm italic text-obsidian/60">
                    Thank you — it's in the book.
                  </p>
                )}
              </div>
            </form>

            {notes.length > 0 && (
              <ul className="mt-10 space-y-6 border-t border-obsidian/10 pt-7">
                {notes.map((note) => (
                  <li key={note.id}>
                    <p className="font-serif text-lg leading-snug italic">“{note.message}”</p>
                    <p className="label mt-2 text-obsidian/40">
                      {note.name} · {formatDate(note.date)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

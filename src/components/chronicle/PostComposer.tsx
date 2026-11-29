import { useEffect, useState, type FormEvent } from "react";
import { fileToDataUrl, type Aspect, type Post } from "@/lib/chronicle";

const ASPECTS: { id: Aspect; label: string }[] = [
  { id: "portrait", label: "Portrait" },
  { id: "square", label: "Square" },
  { id: "tall", label: "Tall" },
  { id: "landscape", label: "Wide" },
];

function today(): string {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function PostComposer({
  onSave,
  onClose,
}: {
  onSave: (post: Post) => boolean;
  onClose: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(today);
  const [aspect, setAspect] = useState<Aspect>("portrait");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!caption.trim() && !file) {
      setError("A photograph, a sentence — or both.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const base = {
        id: newId(),
        caption: caption.trim(),
        location: location.trim() || "Somewhere",
        date,
        aspect,
        created: Date.now(),
      };
      const saved = onSave(file ? { ...base, image: await fileToDataUrl(file) } : base);
      if (!saved) {
        setError("This browser's storage is full. Remove an older memory, then try again.");
        setBusy(false);
        return;
      }
      onClose();
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "That memory could not be saved.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-obsidian/10 pt-8">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_1fr]">
        <div>
          <label
            htmlFor="memory-photo"
            className="relative flex aspect-[4/5] cursor-pointer items-center justify-center overflow-hidden border border-dashed border-obsidian/20 bg-petal-soft transition-colors hover:bg-petal"
          >
            {preview ? (
              <img
                src={preview}
                alt="Your chosen photograph"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="label px-6 text-center text-obsidian/50">
                Add a photograph
                <span className="mt-3 block text-[0.6rem] tracking-[0.2em] text-obsidian/35">
                  JPG or PNG
                </span>
              </span>
            )}
            <input
              id="memory-photo"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </label>
          {preview && (
            <button
              type="button"
              onClick={() => setFile(null)}
              className="label mt-3 text-obsidian/45 hover:text-obsidian"
            >
              Remove photograph
            </button>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="memory-caption" className="label text-obsidian/45">
              The note
            </label>
            <textarea
              id="memory-caption"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              rows={4}
              placeholder="What happened today?"
              className="display mt-3 w-full resize-none border-b border-obsidian/20 bg-transparent pb-3 text-2xl leading-snug placeholder:text-obsidian/25 focus:border-obsidian focus:outline-none"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="memory-location" className="label text-obsidian/45">
                Where
              </label>
              <input
                id="memory-location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Kitchen window"
                className="mt-3 w-full border-b border-obsidian/20 bg-transparent pb-2 text-base placeholder:text-obsidian/25 focus:border-obsidian focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="memory-date" className="label text-obsidian/45">
                When
              </label>
              <input
                id="memory-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-3 w-full border-b border-obsidian/20 bg-transparent pb-2 text-base focus:border-obsidian focus:outline-none"
              />
            </div>
          </div>

          <fieldset>
            <legend className="label text-obsidian/45">Shape</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {ASPECTS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setAspect(option.id)}
                  aria-pressed={aspect === option.id}
                  className={`label border px-4 py-3 transition-colors ${
                    aspect === option.id
                      ? "border-obsidian bg-obsidian text-white"
                      : "border-obsidian/20 text-obsidian/60 hover:border-obsidian/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          {error && <p className="text-sm text-obsidian/70">{error}</p>}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={busy}
              className="label border border-obsidian bg-obsidian px-7 py-4 text-white transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              {busy ? "Keeping it…" : "Keep this memory"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="label text-obsidian/50 hover:text-obsidian"
            >
              Cancel
            </button>
            <p className="text-xs text-obsidian/40">Saved in this browser.</p>
          </div>
        </div>
      </div>
    </form>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MuseFigure } from "@/components/atelier/MuseFigure";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  CATEGORIES,
  DEFAULT_OUTFIT,
  ITEMS_BY_CATEGORY,
  itemName,
  type Category,
  type Outfit,
} from "@/lib/wardrobe";

export const Route = createFileRoute("/atelier")({
  component: Atelier,
  head: () => ({
    meta: [
      { title: "The Radiant Atelier — dress the muse" },
      {
        name: "description",
        content:
          "A dress-up game with a beautiful medium-darkskin bald muse: four looks, two layers, gold and pearl, chosen one piece at a time.",
      },
      { property: "og:title", content: "The Radiant Atelier" },
      { property: "og:description", content: "A wardrobe for the muse who holds still for it." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Atelier() {
  const [outfit, setOutfit] = useState<Outfit>(DEFAULT_OUTFIT);
  const [active, setActive] = useState<Category>("looks");

  const select = (category: Category, id: string | null) => {
    setOutfit((current) => ({ ...current, [category]: current[category] === id ? null : id }));
  };

  const chosen = CATEGORIES.map((category) => itemName(outfit[category.id])).filter(
    (name): name is string => Boolean(name),
  );

  const category = CATEGORIES.find((entry) => entry.id === active);

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* the muse */}
        <div className="sticky top-0 z-20 flex h-[46vh] items-end justify-center bg-[linear-gradient(180deg,#fdf1f0_0%,#ffffff_88%)] px-6 pt-16 lg:h-screen lg:items-center lg:pt-0">
          <div className="relative flex h-full max-h-[760px] items-end justify-center lg:items-center">
            <div className="absolute bottom-4 left-1/2 h-[34vh] w-[34vh] -translate-x-1/2 rounded-full bg-white/70 blur-md lg:h-[46vh] lg:w-[46vh]" />
            <div className="absolute bottom-0 left-1/2 h-[40vh] w-[40vh] -translate-x-1/2 rounded-full border border-obsidian/10 lg:h-[54vh] lg:w-[54vh]" />
            <MuseFigure outfit={outfit} className="relative h-full aspect-[6/11]" breathing />
          </div>
        </div>

        {/* the wardrobe */}
        <div className="relative z-10 bg-white px-6 pt-10 pb-16 md:px-12 md:pt-16">
          <Reveal>
            <p className="label text-obsidian/40">View B — The Game</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)]">The Radiant Atelier</h1>
            <p className="mt-5 max-w-md leading-relaxed text-obsidian/65">
              She stands still. You choose. Each piece materialises in a soft blur — no snapping, no
              strings.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-obsidian/10 pb-4">
            {CATEGORIES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setActive(entry.id)}
                aria-pressed={active === entry.id}
                className={`label pb-1 transition-colors ${
                  active === entry.id
                    ? "border-b border-obsidian text-obsidian"
                    : "text-obsidian/40 hover:text-obsidian/70"
                }`}
              >
                {entry.label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <p className="label text-obsidian/40">{category?.hint}</p>
              {outfit[active] && (
                <button
                  type="button"
                  onClick={() => select(active, null)}
                  className="label text-obsidian/40 transition-colors hover:text-obsidian"
                >
                  Remove
                </button>
              )}
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {ITEMS_BY_CATEGORY[active].map((item) => {
                const selected = outfit[active] === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => select(active, item.id)}
                      aria-pressed={selected}
                      className={`group flex w-full items-center gap-4 border p-4 text-left transition-colors duration-300 ${
                        selected
                          ? "border-obsidian bg-obsidian text-white"
                          : "border-obsidian/15 text-obsidian hover:border-obsidian/45"
                      }`}
                    >
                      <span
                        className="h-10 w-10 shrink-0 rounded-full border border-obsidian/10 transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundColor: item.swatch }}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{item.name}</span>
                        <span
                          className={`mt-1 block text-xs leading-snug ${
                            selected ? "text-white/60" : "text-obsidian/45"
                          }`}
                        >
                          {item.note}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-12 border-t border-obsidian/10 pt-6">
            <p className="label text-obsidian/40">The look</p>
            <p className="display mt-3 text-2xl leading-snug">
              {chosen.length ? chosen.join(" · ") : "Unadorned"}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setOutfit(DEFAULT_OUTFIT)}
                className="label border border-obsidian/20 px-5 py-3 transition-colors hover:border-obsidian"
              >
                Start over
              </button>
              <button
                type="button"
                onClick={() => setOutfit({ ...DEFAULT_OUTFIT, looks: null, adornments: null })}
                className="label text-obsidian/45 transition-colors hover:text-obsidian"
              >
                Bare
              </button>
              <p className="text-xs text-obsidian/35">Tap a chosen piece again to remove it.</p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}

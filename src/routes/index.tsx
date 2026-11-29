import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseFigure } from "@/components/atelier/MuseFigure";
import { PostCard } from "@/components/chronicle/PostCard";
import { HeroSplit } from "@/components/site/HeroSplit";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useChronicle } from "@/hooks/use-chronicle";
import type { Outfit } from "@/lib/wardrobe";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "The Radiant Chronicle — a personal archive" },
      {
        name: "description",
        content:
          "A personal website kept like an old photo album: a chronological feed of small days, and the Radiant Atelier, a dress-up game for a beautiful bald muse.",
      },
      { property: "og:title", content: "The Radiant Chronicle" },
      {
        property: "og:description",
        content:
          "A personal archive of small days, and a wardrobe for the muse who holds still for it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const TEASER_OUTFIT: Outfit = {
  looks: "petal-slip",
  layers: null,
  adornments: "gold-hoops",
  headwear: "silk-wrap",
  shoes: "strappy-heels",
};

function Home() {
  const { posts } = useChronicle();
  const latest = posts.slice(0, 3);

  return (
    <main>
      <HeroSplit />

      <section className="px-6 py-20 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="label text-obsidian/40">The premise</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-8 max-w-4xl text-[clamp(2rem,4.6vw,4.1rem)]">
              I keep this the way people kept photo albums — <em className="italic">warmly</em>, out
              of order, and without editing out the ordinary.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-12 grid gap-8 border-t border-obsidian/10 pt-8 md:grid-cols-[1fr_2fr]">
              <p className="label text-obsidian/40">Since MMXXVI</p>
              <div className="max-w-2xl space-y-4 text-obsidian/70">
                <p>
                  Two rooms, one address. The Chronicle is the diary: photographs, dates, and the
                  small facts that would otherwise be lost. The Atelier is the game: a wardrobe, a
                  muse, and the pleasure of dressing her slowly.
                </p>
                <p>
                  No algorithm, no feed ranking. Newest first, oldest last, the way a shoebox works.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between border-b border-obsidian/10 pb-6">
            <div>
              <p className="label text-obsidian/40">The Chronicle</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">Recent days</h2>
            </div>
            <Link to="/chronicle" className="link-line label hidden pb-2 sm:block">
              All memories →
            </Link>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {latest.map((post, index) => (
              <Reveal key={post.id} delay={index * 90}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>

          <Link to="/chronicle" className="link-line label mt-14 inline-block sm:hidden">
            All memories →
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-petal-soft px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative flex h-[54vh] items-end justify-center">
            <div className="absolute top-1/2 left-1/2 h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-obsidian/10" />
            <div className="absolute top-1/2 left-1/2 h-[30vh] w-[30vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-xl" />
            <MuseFigure
              outfit={TEASER_OUTFIT}
              className="relative h-full aspect-[6/11]"
              breathing
            />
          </div>
          <div>
            <Reveal>
              <p className="label text-obsidian/40">The Atelier</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)]">Dress the muse.</h2>
              <p className="mt-6 max-w-md leading-relaxed text-obsidian/70">
                Four complete looks, two layers, gold and pearl. Choose a piece and it materialises
                onto her in a soft blur — then decide what she keeps.
              </p>
              <Link
                to="/atelier"
                className="label mt-9 inline-flex items-center gap-3 border border-obsidian px-7 py-4 transition-colors duration-300 hover:bg-obsidian hover:text-white"
              >
                Step inside <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

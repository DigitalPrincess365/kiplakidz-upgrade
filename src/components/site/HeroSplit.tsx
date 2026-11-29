import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { MuseFigure } from "@/components/atelier/MuseFigure";
import type { Outfit } from "@/lib/wardrobe";

const HERO_OUTFIT: Outfit = {
  looks: "obsidian-tailoring",
  layers: null,
  adornments: "pearl-strand",
  headwear: null,
  shoes: "strappy-heels",
};

function PortraitPanel() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_16%,#fdf1f0_0%,#f9d8d6_46%,#eec0bf_100%)]" />
      <div className="absolute top-[16%] left-1/2 h-[64vh] w-[64vh] -translate-x-1/2 rounded-full bg-white/40 blur-md" />
      <div className="absolute top-[11%] left-1/2 h-[74vh] w-[74vh] -translate-x-1/2 rounded-full border border-obsidian/10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-[30%] flex justify-center">
        <span
          className="display text-[clamp(3rem,19.5vw,20rem)] leading-none whitespace-nowrap text-transparent"
          style={{ WebkitTextStroke: "1px rgba(17,17,17,0.3)" }}
        >
          RADIANT
        </span>
      </div>
      <div className="absolute inset-x-0 top-[12%] bottom-0 flex items-end justify-center">
        <MuseFigure outfit={HERO_OUTFIT} className="h-full aspect-[6/11]" breathing />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(17,17,17,0.10),transparent_60%)]" />
    </div>
  );
}

export function HeroSplit() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const total = section.offsetHeight - window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / Math.max(total, 1)),
      );
      section.style.setProperty("--p", progress.toFixed(4));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} style={{ "--p": 0 } as CSSProperties} className="relative h-[190vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-petal-soft">
        <h1 className="sr-only">The Radiant Chronicle — a personal archive</h1>

        {/* the two doors, revealed as the portrait parts */}
        <div className="absolute inset-0 grid grid-rows-2 md:grid-cols-2 md:grid-rows-1">
          <Link
            to="/chronicle"
            className="group relative flex flex-col justify-end overflow-hidden bg-petal-soft p-8 md:p-12"
          >
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_18%_18%,rgba(255,255,255,0.85),transparent_70%)]" />
            <span className="label relative text-obsidian/45">View A — The Diary</span>
            <span className="display relative mt-4 text-[clamp(2.4rem,6vw,5rem)]">
              The Chronicle
            </span>
            <span className="relative mt-4 max-w-sm text-sm leading-relaxed text-obsidian/60">
              Every small day, kept in order. Photographs with their dates still attached.
            </span>
            <span className="label relative mt-8 inline-flex items-center gap-3">
              Enter
              <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </Link>
          <Link
            to="/atelier"
            className="group relative flex flex-col justify-end overflow-hidden border-t border-obsidian/10 bg-petal p-8 md:border-t-0 md:border-l md:p-12"
          >
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_82%_18%,rgba(255,255,255,0.7),transparent_70%)]" />
            <span className="label relative text-obsidian/45">View B — The Game</span>
            <span className="display relative mt-4 text-[clamp(2.4rem,6vw,5rem)]">The Atelier</span>
            <span className="relative mt-4 max-w-sm text-sm leading-relaxed text-obsidian/60">
              A wardrobe of four looks and a muse who holds still for it.
            </span>
            <span className="label relative mt-8 inline-flex items-center gap-3">
              Enter
              <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </Link>
        </div>

        {/* the portrait, split down the centre */}
        <div
          className="absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden will-change-transform"
          style={{ transform: "translateX(calc(var(--p) * -100%))" }}
        >
          <div className="absolute inset-y-0 left-0 w-[200%]">
            <PortraitPanel />
          </div>
        </div>
        <div
          className="absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden will-change-transform"
          style={{ transform: "translateX(calc(var(--p) * 100%))" }}
        >
          <div className="absolute inset-y-0 right-0 w-[200%]">
            <PortraitPanel />
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2 text-obsidian/60"
          style={{ opacity: "calc(1 - var(--p) * 3)" }}
        >
          <span className="label">Scroll to part the veil</span>
          <span className="h-10 w-px bg-obsidian/30" />
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PostCard } from "@/components/chronicle/PostCard";
import { PostComposer } from "@/components/chronicle/PostComposer";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useChronicle } from "@/hooks/use-chronicle";

export const Route = createFileRoute("/chronicle")({
  component: Chronicle,
  head: () => ({
    meta: [
      { title: "The Chronicle — every small day, in order" },
      {
        name: "description",
        content:
          "A chronological, algorithm-free photo diary: flowers on the windowsill, coffee, books, light moving across the floor.",
      },
      { property: "og:title", content: "The Chronicle" },
      { property: "og:description", content: "Every small day, kept in order." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Chronicle() {
  const { posts, addPost, removePost } = useChronicle();
  const [composing, setComposing] = useState(false);

  return (
    <main className="pt-28 md:pt-36">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="label text-obsidian/40">View A — The Diary</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,8vw,7rem)]">The Chronicle</h1>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-obsidian/10 pb-6">
            <p className="max-w-md text-obsidian/65">
              Newest first, oldest last. No ranking, no noise — just the record, with the dates
              still attached.
            </p>
            <button
              type="button"
              onClick={() => setComposing((value) => !value)}
              className="label border border-obsidian px-6 py-4 transition-colors duration-300 hover:bg-obsidian hover:text-white"
              aria-expanded={composing}
            >
              {composing ? "Close" : "New memory +"}
            </button>
          </div>

          {composing && (
            <div className="mt-8 pb-4">
              <PostComposer onSave={addPost} onClose={() => setComposing(false)} />
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-baseline justify-between">
            <p className="label text-obsidian/40">{posts.length} memories</p>
            <p className="label text-obsidian/30">MMXXVI</p>
          </div>

          <div className="masonry columns-1 sm:columns-2 lg:columns-3">
            {posts.map((post) => (
              <div key={post.id}>
                <PostCard
                  post={post}
                  onRemove={post.id.startsWith("seed-") ? undefined : removePost}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

import { Link } from "@tanstack/react-router";
import { MemoryArt } from "@/components/art/MemoryArt";
import { formatDate, type Aspect, type Post } from "@/lib/chronicle";

const ASPECT: Record<Aspect, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  tall: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
};

type PostCardProps = {
  post: Post;
  onRemove?: ((id: string) => void) | undefined;
};

export function PostCard({ post, onRemove }: PostCardProps) {
  return (
    <article className="group">
      <div className={`relative overflow-hidden bg-petal-soft ${ASPECT[post.aspect]}`}>
        {post.image ? (
          <img
            src={post.image}
            alt={post.caption}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <MemoryArt
            kind={post.art ?? "flowers"}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        )}
        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(post.id)}
            className="label absolute top-3 right-3 bg-white/85 px-3 py-2 text-obsidian opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
          >
            Remove
          </button>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="font-serif text-sm italic text-obsidian/65">{formatDate(post.date)}</p>
        <p className="label text-obsidian/35">{post.location}</p>
      </div>
      <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-relaxed text-obsidian/85">
        {post.caption}
      </p>
    </article>
  );
}

export function PostCardLink({ post }: { post: Post }) {
  return (
    <Link to="/chronicle" className="block">
      <PostCard post={post} />
    </Link>
  );
}

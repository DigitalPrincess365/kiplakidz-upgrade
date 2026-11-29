import { useCallback, useEffect, useMemo, useState } from "react";
import { SEED_POSTS, loadLocalPosts, saveLocalPosts, sortByDate, type Post } from "@/lib/chronicle";

export function useChronicle() {
  const [local, setLocal] = useState<Post[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocal(loadLocalPosts());
    setReady(true);
  }, []);

  const posts = useMemo(() => sortByDate([...local, ...SEED_POSTS]), [local]);

  const addPost = useCallback(
    (post: Post) => {
      const next = [post, ...local];
      const saved = saveLocalPosts(next);
      if (saved) setLocal(next);
      return saved;
    },
    [local],
  );

  const removePost = useCallback(
    (id: string) => {
      const next = local.filter((post) => post.id !== id);
      if (saveLocalPosts(next)) setLocal(next);
    },
    [local],
  );

  return { posts, addPost, removePost, ready };
}

"use client";

import { useEffect, useState } from "react";
import { withBase } from "@/lib/base";

export type Post = { id: string; src: string; href: string; alt: string };

// Shows the saved posts at once, then swaps in her latest posts from /api/instagram when it is connected.
export function InstagramGrid({ saved }: { saved: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(saved);

  useEffect(() => {
    // Switched on with NEXT_PUBLIC_INSTAGRAM_LIVE=1 once INSTAGRAM_TOKEN is set on Cloudflare
    if (process.env.NEXT_PUBLIC_INSTAGRAM_LIVE !== "1") return;
    let live = true;
    fetch(withBase("/api/instagram"))
      .then((r) => (r.ok ? r.json() : null))
      .then((body: { ok?: boolean; posts?: Post[] } | null) => {
        if (live && body?.ok && body.posts && body.posts.length) setPosts(body.posts);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  return (
    <ul className="ig-grid" data-count={posts.length}>
      {posts.map((p) => (
        <li key={p.id}>
          <a href={p.href} target="_blank" rel="noopener" className="ig-tile">
            <img src={p.src} alt={p.alt} width={640} height={640} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  );
}

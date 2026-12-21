import { Heart, Instagram, MessageCircle } from "lucide-react";
import { formatPostDate, type InstagramPost } from "@/content/instagram";

export function InstagramPostCard({ post }: { post: InstagramPost }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <a
        href={post.url}
        target="_blank"
        rel="noreferrer"
        className="group block aspect-[4/5] w-full overflow-hidden bg-muted"
      >
        <img
          src={post.image}
          alt={post.alt}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-accent px-2.5 py-1 text-accent-foreground">
            {post.type}
          </span>
          <span className="text-muted-foreground">
            {post.format} · {formatPostDate(post.date)}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold">{post.title}</h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">{post.caption}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Heart className="h-4 w-4" /> {post.likes ?? "—"}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="h-4 w-4" /> {post.comments ?? "—"}
          </span>
          <a
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="ml-auto flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <Instagram className="h-4 w-4" /> View post
          </a>
        </div>
      </div>
    </article>
  );
}

export function InstagramPostGrid({ posts }: { posts: InstagramPost[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <InstagramPostCard key={p.id} post={p} />
      ))}
    </div>
  );
}

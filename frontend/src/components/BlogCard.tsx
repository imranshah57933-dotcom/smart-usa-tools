import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import { Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="card-vibrant card-interactive group relative flex h-full flex-col overflow-hidden p-6 group-hover:shadow-sky-200/40">
      <div
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-sky-500 via-cyan-400 to-teal-400"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-sky-400 to-cyan-400 opacity-30 blur-2xl"
        aria-hidden
      />

      <span className="relative mb-3 w-fit rounded-full border border-sky-200 bg-gradient-to-r from-sky-50 to-cyan-50 px-3 py-1 text-xs font-semibold text-sky-700">
        {post.category}
      </span>
      <h3 className="relative text-lg font-semibold text-text">{post.title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-text-body">{post.excerpt}</p>
      <div className="relative mt-4 flex items-center gap-4 text-xs text-text-muted">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-sky-500" aria-hidden />
          {post.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-sky-500" aria-hidden />
          {post.readTime}
        </span>
      </div>
      <Link
        href={post.slug === "how-to-build-credit-in-the-us" ? "/guides/how-to-build-credit" : "/blog"}
        className="relative mt-5 inline-flex w-fit items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-700 transition-all hover:bg-sky-600 hover:text-white"
      >
        Read Article 
        <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
          →
        </span>
      </Link>
    </article>
  );
}

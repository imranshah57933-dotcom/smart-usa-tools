import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blog";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Blog — Tips & Guides for Life in the USA",
  description:
    "Read articles about credit, rent, overtime pay, invoicing, and more everyday topics for US residents.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="container-main py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-text sm:text-4xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-text-body">
          Practical tips and guides for everyday life in the United States.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}

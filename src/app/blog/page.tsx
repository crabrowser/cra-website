import { Suspense } from "react";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { Pagination } from "./_components/pagination";
import { PostCard } from "./_components/post-card";
import { getArticles } from "./_lib/spook";

// Posts per page in the list.
const PAGE_SIZE = 9;

export const metadata = pageMetadata({
  title: "Blog",
  description: "Guides for moving from Arc to Cra, getting more out of a sidebar browser, and notes on how Cra is built.",
  path: "/blog",
});

// The page number comes from the query string, which is only known per request,
// so the list streams in under the static header. The feed itself is cached.
async function PostList({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const articles = await getArticles();

  if (articles.length === 0) return <p className="blog-empty">No posts yet. Check back soon.</p>;

  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (current - 1) * PAGE_SIZE;

  return (
    <>
      <ul className="blog-grid">
        {articles.slice(start, start + PAGE_SIZE).map((a) => (
          <PostCard key={a.id} article={a} />
        ))}
      </ul>
      <Pagination currentPage={current} totalPages={totalPages} />
    </>
  );
}

export default function BlogIndexPage({ searchParams }: PageProps<"/blog">) {
  return (
    <main className="blog-page">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <header>
        <p className="blog-eyebrow">Blog</p>
        <h1 className="blog-title">Notes on browsing calmly</h1>
        <p className="blog-lead">Guides for moving from Arc, getting more out of a sidebar browser, and how Cra is built.</p>
      </header>

      <Suspense fallback={<ul className="blog-grid" aria-busy="true" />}>
        <PostList searchParams={searchParams as Promise<{ page?: string }>} />
      </Suspense>
    </main>
  );
}

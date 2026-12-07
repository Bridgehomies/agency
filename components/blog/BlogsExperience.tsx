"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Eye, Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

const PAGE_SIZE = 15;

// ── Editorial design tokens same palette/fonts as the article page ──────
// ink #0a0a0a · paper #f5f1ea · muted #6b6560 · accent #c8401a · rule #d4cfc6
const F_BEBAS = "var(--font-bebas), sans-serif";
const F_BASK = "var(--font-baskerville), serif";
const F_MONO = "var(--font-plex-mono), monospace";
const F_SANS = "var(--font-plex-sans), sans-serif";

function formatViews(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
}

function formatDate(iso: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  } catch { return iso; }
}

function LiveViewCount({ slug, initialViews }: { slug: string; initialViews: number }) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    fetch(`/api/blog/views?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { views?: number } | null) => {
        if (typeof data?.views === "number") setViews(data.views);
      })
      .catch(() => undefined);
  }, [slug]);

  return <>{formatViews(views)}</>;
}

export default function BlogsExperience({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [categorySearch, setCategorySearch] = useState("");
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);
  const visibleCategories = categories.filter((item) =>
    item.toLowerCase().includes(categorySearch.trim().toLowerCase())
  );

  const pinnedPosts = filteredPosts.slice(0, 2);
  const restPosts = filteredPosts.slice(2);
  const pageCount = Math.max(1, Math.ceil(restPosts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pagePosts = restPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function goToPage(p: number) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function PostCard({ post, featured }: { post: BlogPost; featured: boolean }) {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className={`group flex h-full flex-col bg-white transition-transform duration-200 hover:-translate-y-[2px] ${featured ? "md:col-span-2 xl:col-span-2" : ""}`}
      >
        <div className={`relative overflow-hidden bg-[#f5f1ea] ${featured ? "h-64" : "h-48"}`}>
          {post.coverImage ? (
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#f5f1ea] to-[#ece5d8]" />
          )}
          {post.category && (
            <span
              className="absolute left-0 top-4 bg-[#0a0a0a] px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[#f5f1ea]"
              style={{ fontFamily: F_MONO }}
            >
              {post.category}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col border border-t-0 border-[#d4cfc6] p-5">
          <p className="mb-2 text-[0.62rem] uppercase tracking-[0.14em] text-violet-400" style={{ fontFamily: F_MONO }}>
            {formatDate(post.date)}
          </p>
          <h2
            className={`font-bold leading-snug text-[#0a0a0a] ${featured ? "text-[1.6rem]" : "text-lg"}`}
            style={{ fontFamily: F_BASK }}
          >
            {post.title}
          </h2>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6b6560]" style={{ fontFamily: F_SANS }}>
            {post.excerpt}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-[#d4cfc6] pt-4">
            <div className="flex items-center gap-4 text-[0.65rem] text-[#6b6560]" style={{ fontFamily: F_MONO }}>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{post.readTime}</span>
              <span className="flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" /><LiveViewCount slug={post.slug} initialViews={post.views} /></span>
            </div>
            <span
              className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.1em] text-violet-500 transition group-hover:text-[#0a0a0a]"
              style={{ fontFamily: F_MONO }}
            >
              Read <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a]">

      {/* ── HERO ── */}
      <div className="bg-[#f5f1ea] border-b border-[#d4cfc6]">
        <div className="mx-auto max-w-[1340px] px-6 md:px-12 pt-36 pb-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1.5 w-1.5 bg-violet-500" aria-hidden="true" />
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#6b6560]" style={{ fontFamily: F_MONO }}>
              Bridge Homies Editorial
            </span>
          </div>

          <div className="mb-8 h-[2px] w-16 bg-[#0a0a0a]" />

          <h1
            className="text-[clamp(2.4rem,6vw,4.6rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#0a0a0a]"
            style={{ fontFamily: F_BEBAS }}
          >
            AI Engineering &amp; <span className="text-violet-500">SaaS</span> Development
          </h1>
          <p
            className="mt-6 max-w-2xl text-[1.05rem] italic leading-[1.7] text-[#6b6560]"
            style={{ fontFamily: F_BASK }}
          >
            In-depth articles on SaaS development, custom web apps, AI integrations, automation, and software engineering written by practitioners for founders and developers.
          </p>

          {/* ── SEARCH + FILTER ── */}
          <div className="mt-10 border-t border-[#d4cfc6] pt-8">
            <label className="relative block max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-600" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search by title, topic, or tag"
                className="w-full border border-[#d4cfc6] bg-white py-3 pl-11 pr-5 text-sm text-[#0a0a0a] outline-none placeholder:text-[#6b6560] focus:border-[#c8401a]"
                style={{ fontFamily: F_SANS }}
              />
            </label>

            <div className="mt-5 max-w-md">
              <label className="mb-2 block text-[0.65rem] uppercase tracking-[0.12em] text-[#6b6560]" style={{ fontFamily: F_MONO }} htmlFor="category-search">Filter by category</label>
              <input id="category-search" value={categorySearch} onChange={(e) => setCategorySearch(e.target.value)} placeholder="Search categories…" className="w-full border border-[#d4cfc6] bg-white px-4 py-2.5 text-sm outline-none focus:border-violet-600" style={{ fontFamily: F_SANS }} />
              <select aria-label="Choose article category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="mt-2 w-full border border-[#d4cfc6] bg-white px-4 py-3 text-sm text-[#0a0a0a]" style={{ fontFamily: F_SANS }}>
                {visibleCategories.length ? visibleCategories.map((item) => <option key={item} value={item}>{item}</option>) : <option value={category}>{category}</option>}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── POST GRID ── */}
      <section className="mx-auto max-w-[1340px] px-6 md:px-12 py-10 pb-24">
        {filteredPosts.length === 0 ? (
          <div className="border border-dashed border-[#d4cfc6] bg-[#f5f1ea] px-8 py-24 text-center">
            <p className="text-[2rem] uppercase tracking-[0.02em] text-[#0a0a0a]" style={{ fontFamily: F_BEBAS }}>
              No matching articles
            </p>
            <p className="mt-3 text-sm text-[#6b6560]" style={{ fontFamily: F_SANS }}>
              Adjust the category or search query to find a post.
            </p>
          </div>
        ) : (
          <>
            {/* Top 2 posts stay pinned across every page */}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {pinnedPosts.map((post, index) => (
                <PostCard key={post.slug} post={post} featured={index === 0 && category === "All" && !query} />
              ))}
            </div>

            {pagePosts.length > 0 && (
              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {pagePosts.map((post) => (
                  <PostCard key={post.slug} post={post} featured={false} />
                ))}
              </div>
            )}
          </>
        )}

        {/* ── PAGINATION ── */}
        {pageCount > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2" style={{ fontFamily: F_MONO }}>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="border border-violet-200 bg-white px-4 py-2 text-[0.65rem] uppercase tracking-[0.1em] text-[#6b6560] transition hover:border-[#0a0a0a] hover:text-[#0a0a0a] disabled:opacity-30 disabled:pointer-events-none"
            >
              Prev
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => goToPage(p)}
                className={`h-9 w-9 border text-[0.65rem] transition ${p === currentPage
                    ? "border-[#0a0a0a] bg-violet-800 text-[#f5f1ea]"
                    : "border-[#d4cfc6] bg-white text-[#6b6560] hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
                  }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pageCount}
              className="border border-violet-200 bg-white px-4 py-2 text-[0.65rem] uppercase tracking-[0.1em] text-[#6b6560] transition hover:border-[#0a0a0a] hover:text-[#0a0a0a] disabled:opacity-30 disabled:pointer-events-none"
            >
              Next
            </button>
          </div>
        )}

      </section>
    </div>
  );
}

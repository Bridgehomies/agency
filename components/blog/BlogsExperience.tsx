"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Clock, Eye, Search, SlidersHorizontal, X } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

const PAGE_SIZE = 15;
const QUICK_CATEGORY_LIMIT = 6;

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
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [page, setPage] = useState(1);

  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const categorySearchInputRef = useRef<HTMLInputElement>(null);

  const categoryStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      if (!post.category) continue;
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    return [{ name: "All", count: posts.length }, ...sorted];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);

  const visibleCategories = useMemo(() => {
    const q = categorySearch.trim().toLowerCase();
    if (!q) return categoryStats;
    return categoryStats.filter((item) => item.name.toLowerCase().includes(q));
  }, [categorySearch, categoryStats]);

  const quickCategories = useMemo(
    () => categoryStats.slice(0, 1 + QUICK_CATEGORY_LIMIT),
    [categoryStats]
  );

  const remainingCategoryCount = Math.max(
    0,
    categoryStats.length - quickCategories.length
  );

  const selectedCategoryStat = useMemo(
    () => categoryStats.find((item) => item.name === category) ?? categoryStats[0],
    [category, categoryStats]
  );

  const activeLongTailCategory = useMemo(() => {
    if (category === "All") return null;
    if (quickCategories.some((item) => item.name === category)) return null;
    return selectedCategoryStat ?? null;
  }, [category, quickCategories, selectedCategoryStat]);

  const isFiltered = category !== "All" || query.trim().length > 0;

  useEffect(() => {
    if (!categoryMenuOpen) return;
    categorySearchInputRef.current?.focus();

    function handlePointerDown(event: MouseEvent) {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target as Node)
      ) {
        setCategoryMenuOpen(false);
        setCategorySearch("");
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCategoryMenuOpen(false);
        setCategorySearch("");
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [categoryMenuOpen]);

  function selectCategory(next: string) {
    setCategory(next);
    setPage(1);
    setCategoryMenuOpen(false);
    setCategorySearch("");
  }

  function resetFilters() {
    setQuery("");
    setCategory("All");
    setCategorySearch("");
    setCategoryMenuOpen(false);
    setPage(1);
  }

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
          <div className="mt-10 border-t border-[#d4cfc6] pt-7">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_320px_auto] lg:items-center">
              {/* Article Search */}
              <div className="group relative flex h-12 items-center border border-[#d4cfc6] bg-white transition-colors focus-within:border-[#0a0a0a]">
                <Search className="pointer-events-none ml-4 h-4 w-4 shrink-0 text-[#6b6560] transition-colors group-focus-within:text-violet-600" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search articles by title, topic, or tag..."
                  aria-label="Search articles by title, topic, or tag"
                  className="h-full w-full bg-transparent px-3.5 text-sm text-[#0a0a0a] outline-none placeholder:text-[#8a837c]"
                  style={{ fontFamily: F_SANS }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setPage(1);
                    }}
                    aria-label="Clear search query"
                    className="mr-2.5 flex h-7 w-7 shrink-0 items-center justify-center text-[#6b6560] transition-colors hover:bg-[#f5f1ea] hover:text-[#0a0a0a]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Searchable Category Combobox */}
              <div className="relative" ref={categoryDropdownRef}>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={categoryMenuOpen}
                  aria-label="Filter by category"
                  onClick={() => setCategoryMenuOpen((open) => !open)}
                  className={`flex h-12 w-full items-center justify-between gap-3 border bg-white px-4 text-left transition-colors ${
                    categoryMenuOpen || category !== "All"
                      ? "border-[#0a0a0a]"
                      : "border-[#d4cfc6] hover:border-[#0a0a0a]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <SlidersHorizontal
                      className={`h-3.5 w-3.5 shrink-0 ${
                        category !== "All" ? "text-violet-600" : "text-[#6b6560]"
                      }`}
                    />
                    <span
                      className="shrink-0 text-[0.6rem] uppercase tracking-[0.14em] text-[#8a837c]"
                      style={{ fontFamily: F_MONO }}
                    >
                      Topic
                    </span>
                    <span className="h-3.5 w-px shrink-0 bg-[#d4cfc6]" aria-hidden="true" />
                    <span
                      className="truncate text-sm font-medium text-[#0a0a0a]"
                      style={{ fontFamily: F_SANS }}
                    >
                      {category === "All" ? "All categories" : category}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span
                      className="bg-[#f5f1ea] px-1.5 py-0.5 text-[0.65rem] tabular-nums text-[#6b6560]"
                      style={{ fontFamily: F_MONO }}
                    >
                      {selectedCategoryStat?.count ?? posts.length}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#6b6560] transition-transform duration-200 ${
                        categoryMenuOpen ? "rotate-180 text-[#0a0a0a]" : ""
                      }`}
                    />
                  </span>
                </button>

                {categoryMenuOpen && (
                  <div className="absolute left-0 right-0 top-full z-30 mt-1.5 border border-[#0a0a0a] bg-white shadow-[0_16px_36px_-14px_rgba(10,10,10,0.22)]">
                    <div className="border-b border-[#e5e0d8] bg-[#faf8f4] p-2.5">
                      <div className="relative flex items-center border border-[#d4cfc6] bg-white transition-colors focus-within:border-violet-600">
                        <Search className="pointer-events-none ml-3 h-3.5 w-3.5 shrink-0 text-[#6b6560]" />
                        <input
                          ref={categorySearchInputRef}
                          type="text"
                          value={categorySearch}
                          onChange={(e) => setCategorySearch(e.target.value)}
                          placeholder={`Filter ${Math.max(0, categoryStats.length - 1)} categories...`}
                          aria-label="Search categories"
                          className="w-full bg-transparent px-2.5 py-2 text-xs text-[#0a0a0a] outline-none placeholder:text-[#8a837c]"
                          style={{ fontFamily: F_SANS }}
                        />
                        {categorySearch && (
                          <button
                            type="button"
                            onClick={() => setCategorySearch("")}
                            aria-label="Clear category search"
                            className="mr-1.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#6b6560] hover:text-[#0a0a0a]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      role="listbox"
                      aria-label="Article categories"
                      className="max-h-72 overflow-y-auto divide-y divide-[#f0ece4] py-1"
                    >
                      {visibleCategories.length > 0 ? (
                        visibleCategories.map((item) => {
                          const isActive = category === item.name;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onClick={() => selectCategory(item.name)}
                              className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                                isActive
                                  ? "bg-[#0a0a0a] text-[#f5f1ea]"
                                  : "text-[#2c2926] hover:bg-[#f5f1ea]"
                              }`}
                              style={{ fontFamily: F_SANS }}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                {isActive && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                                )}
                                <span className="truncate">
                                  {item.name === "All" ? "All categories" : item.name}
                                </span>
                              </span>
                              <span
                                className={`shrink-0 text-[0.65rem] tabular-nums ${
                                  isActive ? "text-violet-300" : "text-[#8a837c]"
                                }`}
                                style={{ fontFamily: F_MONO }}
                              >
                                {item.count}
                              </span>
                            </button>
                          );
                        })
                      ) : (
                        <p
                          className="px-4 py-6 text-center text-xs text-[#6b6560]"
                          style={{ fontFamily: F_SANS }}
                        >
                          No category matches &ldquo;{categorySearch}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Result Counter + Reset */}
              <div className="flex items-center justify-between gap-3 lg:justify-end lg:pl-2">
                <p
                  className="whitespace-nowrap text-[0.68rem] uppercase tracking-[0.14em] text-[#6b6560] tabular-nums"
                  style={{ fontFamily: F_MONO }}
                >
                  {isFiltered ? (
                    <>
                      <span className="font-semibold text-[#0a0a0a]">{filteredPosts.length}</span>{" "}
                      of {posts.length} articles
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-[#0a0a0a]">{posts.length}</span> articles
                    </>
                  )}
                </p>
                {isFiltered && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 border border-[#d4cfc6] bg-white px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.12em] text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f5f1ea]"
                    style={{ fontFamily: F_MONO }}
                  >
                    <X className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Quick Popular Topic Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span
                className="mr-1 text-[0.62rem] uppercase tracking-[0.16em] text-[#8a837c]"
                style={{ fontFamily: F_MONO }}
              >
                Topics
              </span>
              {quickCategories.map((item) => {
                const active = category === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => selectCategory(item.name)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[0.72rem] transition-colors ${
                      active
                        ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#f5f1ea]"
                        : "border-[#d4cfc6] bg-white/80 text-[#4a4540] hover:border-[#0a0a0a] hover:bg-white hover:text-[#0a0a0a]"
                    }`}
                    style={{ fontFamily: F_SANS }}
                  >
                    <span>{item.name}</span>
                    <span
                      className={`text-[0.6rem] tabular-nums ${
                        active ? "text-violet-300" : "text-[#8a837c]"
                      }`}
                      style={{ fontFamily: F_MONO }}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}

              {activeLongTailCategory && (
                <button
                  type="button"
                  onClick={() => selectCategory("All")}
                  className="inline-flex items-center gap-2 border border-violet-600 bg-violet-600 px-3 py-1.5 text-[0.72rem] text-white transition-colors hover:bg-violet-700"
                  style={{ fontFamily: F_SANS }}
                  title="Remove category filter"
                >
                  <span>{activeLongTailCategory.name}</span>
                  <span
                    className="text-[0.6rem] tabular-nums text-violet-200"
                    style={{ fontFamily: F_MONO }}
                  >
                    {activeLongTailCategory.count}
                  </span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {remainingCategoryCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCategoryMenuOpen(true)}
                  className="inline-flex items-center border border-dashed border-[#c4beb4] px-3 py-1.5 text-[0.64rem] uppercase tracking-[0.1em] text-[#6b6560] transition-colors hover:border-[#0a0a0a] hover:bg-white hover:text-[#0a0a0a]"
                  style={{ fontFamily: F_MONO }}
                >
                  +{remainingCategoryCount} more
                </button>
              )}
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
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 border border-[#0a0a0a] bg-[#0a0a0a] px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.14em] text-[#f5f1ea] transition-colors hover:border-violet-700 hover:bg-violet-700"
                style={{ fontFamily: F_MONO }}
              >
                Clear all filters
              </button>
            )}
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
              className="border border-[#d4cfc6] bg-white px-4 py-2 text-[0.65rem] uppercase tracking-[0.1em] text-[#6b6560] transition hover:border-[#0a0a0a] hover:text-[#0a0a0a] disabled:opacity-30 disabled:pointer-events-none"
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
              className="border border-[#d4cfc6] bg-white px-4 py-2 text-[0.65rem] uppercase tracking-[0.1em] text-[#6b6560] transition hover:border-[#0a0a0a] hover:text-[#0a0a0a] disabled:opacity-30 disabled:pointer-events-none"
            >
              Next
            </button>
          </div>
        )}

      </section>
    </div>
  );
}

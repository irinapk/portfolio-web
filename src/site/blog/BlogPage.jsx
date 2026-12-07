import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { Nav, ScrollChrome } from "../components/Chrome";
import PhotoBanner from "./PhotoBanner";
import PostCard from "./PostCard";
import Cube3D from "./Cube3D";
import BlogFooter from "./BlogFooter";
import { CATEGORIES, getPosts } from "../data/posts";

export default function BlogPage() {
  const { t } = useTranslation();
  const posts = getPosts();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Blog · Irina Park";
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || [p.title, p.excerpt, ...p.tags].join(" ").toLowerCase().includes(q)),
    );
  }, [posts, category, query]);

  const [featured, ...rest] = filtered;
  const showFeatured = featured && category === "All" && !query;
  const list = showFeatured ? rest : filtered;

  return (
    <div className="site blog">
      <ScrollChrome chapters={false} />
      <Nav />
      <main id="top">
        <section className="blog-hero wrap">
          <PhotoBanner src="/images/blog/banner.jpg" alt={t("blog.bannerAlt")} position="50% 28%">
            <span className="chip">{t("blog.chip")}</span>
            <h1 className="blog-hero__title">
              <Trans i18nKey="blog.title" components={{ em: <span className="serif" />, br: <br /> }} />
            </h1>
            <p className="lede">{t("blog.lede")}</p>
          </PhotoBanner>
        </section>

        <section className="blog-list wrap" aria-labelledby="blog-list-title">
          <div className="blog-list__toolbar">
            <h2 id="blog-list-title" className="visually-hidden">
              {t("blog.listTitle")}
            </h2>
            <div className="filters" role="toolbar" aria-label={t("blog.filterLabel")}>
              {["All", ...CATEGORIES].map((c) => (
                <button key={c} className={`filter${category === c ? " is-on" : ""}`} aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c === "All" ? t("work.all") : c}
                  <sup>{c === "All" ? posts.length : posts.filter((p) => p.category === c).length}</sup>
                </button>
              ))}
            </div>
            <label className="blog-search">
              <span className="visually-hidden">{t("blog.search")}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="9" cy="9" r="6" />
                <path d="m14 14 4 4" />
              </svg>
              <input id="blog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("blog.search")} />
            </label>
          </div>

          {posts.length === 0 ? (
            <div className="blog-empty">
              <Cube3D size={110} glyph="✎" label="Soon" hue="lilac" />
              <h3>{t("blog.emptyTitle")}</h3>
              <p>{t("blog.emptyText")}</p>
              <Link className="btn btn--ghost" to={{ pathname: "/", hash: "#contact" }}>
                {t("nav.talk")} →
              </Link>
            </div>
          ) : filtered.length === 0 ? (
            <div className="blog-empty blog-empty--sm">
              <h3>{t("blog.noResults")}</h3>
              <button
                className="btn btn--ghost"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
              >
                {t("blog.reset")}
              </button>
            </div>
          ) : (
            <>
              {showFeatured && (
                <div className="blog-featured">
                  <PostCard post={featured} index={posts.indexOf(featured)} featured />
                </div>
              )}
              <div className="post-grid">
                {list.map((p) => (
                  <PostCard key={p.slug} post={p} index={posts.indexOf(p)} />
                ))}
              </div>
            </>
          )}
        </section>
      </main>
      <BlogFooter />
    </div>
  );
}

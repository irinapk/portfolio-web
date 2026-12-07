import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Nav, ScrollChrome } from "../components/Chrome";
import Cube3D from "./Cube3D";
import PostCard, { formatDate } from "./PostCard";
import PostContent, { headingId } from "./PostContent";
import BlogFooter from "./BlogFooter";
import { CATEGORY_STYLE, getPost, getPosts, readingMinutes } from "../data/posts";
import { addTick, prefersReducedMotion } from "../lib/ticker";

/** Table of contents built from the post's h2 blocks; highlights the section you're reading. */
function OnThisPage({ headings }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(headings[0]?.id);
  useEffect(() => {
    let current = null;
    return addTick(() => {
      let next = headings[0]?.id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.3) next = h.id;
      }
      if (next !== current) {
        current = next;
        setActive(next);
      }
    });
  }, [headings]);
  if (!headings.length) return null;
  return (
    <nav className="toc" aria-label={t("blog.onThisPage")}>
      <span className="mono muted">{t("blog.onThisPage")}</span>
      <ol>
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className={active === h.id ? "is-active" : ""}>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const post = getPost(slug);
  const cubeRef = useRef(null);

  useEffect(() => {
    document.title = post ? `${post.title} · Irina Park` : "Post not found · Irina Park";
  }, [post]);

  // the header cube turns as you scroll through the article
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let ry = -28;
    return addTick(() => {
      const target = -28 + window.scrollY * 0.25;
      ry += (target - ry) * 0.1;
      cubeRef.current?.style.setProperty("--ry", `${ry}deg`);
      cubeRef.current?.style.setProperty("--rx", `${-18 + Math.sin(ry / 40) * 6}deg`);
    });
  }, [slug]);

  if (!post) {
    return (
      <div className="site blog">
        <Nav />
        <main className="post-missing wrap">
          <Cube3D size={96} glyph="?" label="404" hue="chili" />
          <h1 className="h-big">{t("blog.missingTitle")}</h1>
          <Link className="btn btn--primary" to="/posts">
            ← {t("blog.back")}
          </Link>
        </main>
        <BlogFooter />
      </div>
    );
  }

  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const style = CATEGORY_STYLE[post.category] || CATEGORY_STYLE.Frontend;
  const headings = post.content.filter((b) => b.type === "h2").map((b) => ({ id: headingId(b.text), text: b.text }));

  return (
    <div className={`site blog post post--${style.hue}`}>
      <ScrollChrome chapters={false} />
      <Nav />
      <main id="top">
        <header className="post-head wrap">
          <div className="post-head__copy">
            <Link className="post-head__back mono" to="/posts">
              ← {t("blog.back")}
            </Link>
            <div className="post-head__meta mono">
              <span className="post-card__cat">{post.category}</span>
              <span>{formatDate(post.date, i18n.language)}</span>
              <span>{t("blog.minutes", { count: readingMinutes(post) })}</span>
              {post.placeholder && <span className="post-head__badge">{t("blog.placeholder")}</span>}
            </div>
            <h1 className="post-head__title">{post.title}</h1>
            <p className="lede">{post.excerpt}</p>
            <div className="post-head__author">
              <img src="/images/profile_2.png" alt="" />
              <div>
                <strong>Irina Park</strong>
                <span className="muted">{t("blog.role")}</span>
              </div>
            </div>
          </div>
          <div className="post-head__art" aria-hidden="true">
            <div className="post-head__halo" />
            <Cube3D ref={cubeRef} size={150} glyph={style.glyph} label={post.category} hue={style.hue} spin="scroll" />
            <div className="post-head__floor" />
          </div>
        </header>

        {post.cover && (
          <div className="post-cover wrap">
            <img src={post.cover} alt="" />
          </div>
        )}

        <div className="post-body wrap">
          <aside className="post-body__aside">
            <OnThisPage headings={headings} />
            <div className="tags">
              {post.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </aside>
          <article className="article">
            <PostContent blocks={post.content} />
          </article>
        </div>

        {(newer || older) && (
          <section className="post-more wrap">
            <h2 className="mono muted">{t("blog.more")}</h2>
            <div className="post-grid post-grid--two">
              {[older, newer].filter(Boolean).map((p) => (
                <PostCard key={p.slug} post={p} index={posts.indexOf(p)} />
              ))}
            </div>
          </section>
        )}
      </main>
      <BlogFooter />
    </div>
  );
}

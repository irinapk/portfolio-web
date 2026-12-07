import { useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Cube3D from "./Cube3D";
import { CATEGORY_STYLE, readingMinutes } from "../data/posts";
import { prefersReducedMotion } from "../lib/ticker";

export function formatDate(date, lang) {
  return new Intl.DateTimeFormat(lang?.startsWith("ko") ? "ko-KR" : "en-GB", { year: "numeric", month: "short", day: "numeric" }).format(
    new Date(`${date}T00:00:00`),
  );
}

/** Post card. The card tilts toward the pointer and its layers sit at different depths (title, cube). */
export default function PostCard({ post, index, featured = false }) {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const style = CATEGORY_STYLE[post.category] || CATEGORY_STYLE.Frontend;

  const move = (e) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * (featured ? 5 : 8)}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * (featured ? 7 : 10)}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      to={`/posts/${post.slug}`}
      className={`post-card post-card--${style.hue}${featured ? " post-card--featured" : ""}`}
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <div className="post-card__media">
        {post.cover ? (
          <img src={post.cover} alt="" loading="lazy" />
        ) : (
          <div className="post-card__art" aria-hidden="true">
            <span className="post-card__num">{String(index + 1).padStart(2, "0")}</span>
            <span className="post-card__grid" />
          </div>
        )}
        <Cube3D className="post-card__cube" size={featured ? 84 : 54} glyph={style.glyph} label={post.category} hue={style.hue} />
        {post.placeholder && <span className="post-card__badge mono">{t("blog.placeholder")}</span>}
        <span className="post-card__glare" aria-hidden="true" />
      </div>
      <div className="post-card__body">
        <div className="post-card__meta mono">
          <span className="post-card__cat">{post.category}</span>
          <span>{formatDate(post.date, i18n.language)}</span>
          <span>{t("blog.minutes", { count: readingMinutes(post) })}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="post-card__foot">
          <div className="tags">
            {post.tags.slice(0, 3).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <span className="post-card__read mono">{t("blog.read")} →</span>
        </div>
      </div>
    </Link>
  );
}

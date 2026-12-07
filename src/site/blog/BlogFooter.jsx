import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EMAIL, SOCIALS } from "../data/content";

export default function BlogFooter() {
  const { t } = useTranslation();
  return (
    <footer className="blog-footer wrap">
      <div className="blog-footer__cta">
        <h2 className="h-big">{t("contact.title")}</h2>
        <a className="contact__addr" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
      <div className="blog-footer__row mono">
        <span>© 2026 Irina Park</span>
        <nav className="blog-footer__links" aria-label="Footer">
          <Link to="/">{t("blog.home")}</Link>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label} ↗
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

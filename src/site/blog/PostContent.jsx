import { useState } from "react";
import { useTranslation } from "react-i18next";

export const headingId = (text) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/(^-|-$)/g, "");

function CodeBlock({ lang, code }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the code is still selectable */
    }
  };
  return (
    <figure className="article__code">
      <figcaption className="mono">
        <span>{lang}</span>
        <button onClick={copy}>{copied ? t("blog.copied") : t("blog.copy")}</button>
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/** Renders the `content` blocks of a post (see data/posts.js for the block types). */
export default function PostContent({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case "h2":
        return (
          <h2 key={i} id={headingId(b.text)}>
            {b.text}
          </h2>
        );
      case "h3":
        return (
          <h3 key={i} id={headingId(b.text)}>
            {b.text}
          </h3>
        );
      case "list": {
        const Tag = b.ordered ? "ol" : "ul";
        return (
          <Tag key={i}>
            {b.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </Tag>
        );
      }
      case "quote":
        return (
          <blockquote key={i}>
            <p>{b.text}</p>
            {b.cite && <cite className="mono">{b.cite}</cite>}
          </blockquote>
        );
      case "code":
        return <CodeBlock key={i} lang={b.lang} code={b.code} />;
      case "image":
        return (
          <figure key={i} className="article__figure">
            <img src={b.src} alt={b.alt || ""} loading="lazy" />
            {b.caption && <figcaption>{b.caption}</figcaption>}
          </figure>
        );
      case "callout":
        return (
          <aside key={i} className="article__callout">
            {b.title && <strong>{b.title}</strong>}
            <p>{b.text}</p>
          </aside>
        );
      default:
        return <p key={i}>{b.text}</p>;
    }
  });
}

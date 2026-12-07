import { useEffect, useRef } from "react";
import { addTick, prefersReducedMotion } from "../lib/ticker";

/** Photo banner with the headline over a soft gradient. The photo drifts slightly slower than the page (parallax). */
export default function PhotoBanner({ src, alt, position = "50% 30%", children }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    return addTick(() => {
      const wrap = wrapRef.current, img = imgRef.current;
      if (!wrap || !img) return;
      const r = wrap.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
      img.style.transform = `translate3d(0, ${p * -40}px, 0) scale(1.1)`;
    });
  }, []);

  return (
    <div className="photo-banner" ref={wrapRef}>
      <img className="photo-banner__img" ref={imgRef} src={src} alt={alt} style={{ objectPosition: position }} />
      <div className="photo-banner__shade" aria-hidden="true" />
      <div className="photo-banner__content">{children}</div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/ticker";

// NOT USED at the moment (kept for later). Usage: <LensBanner src=".." alt=".." focusY={0.6}>{overlay}</LensBanner>
// A photo banner with a glass lens that follows the pointer: inside the lens the photo is
// magnified, in full colour, with chromatic edges and a specular highlight; outside it is toned down
// so the headline stays readable. Falls back to a plain <img> without WebGL.

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uMouse;      // lens centre in uv (0..1, origin bottom-left)
uniform float uAspect;    // banner width / height
uniform float uRadius;    // lens radius in banner-height units
uniform float uZoom;      // 0..1 magnification amount
uniform vec2 uCover;      // uv scale for object-fit: cover
uniform vec2 uOffset;     // focus offset
varying vec2 vUv;

vec3 tex(vec2 uv){ return texture2D(uTex, clamp((uv - .5) * uCover + .5 + uOffset, 0., 1.)).rgb; }

void main(){
  vec2 d = vUv - uMouse; d.x *= uAspect;
  float dist = length(d);
  float r = uRadius;
  float k = clamp(dist / r, 0., 1.);
  float inLens = 1. - smoothstep(r - .003, r + .003, dist);
  float z = sqrt(max(0., 1. - k * k));            // height of a sphere cap
  vec2 dir = dist > 0. ? d / dist : vec2(0.);

  // magnify toward the centre and bend more at the rim, like a glass marble
  vec2 local = (vUv - uMouse) * (1. - uZoom * (.3 + .15 * z));
  vec2 bend = dir * (1. - z) * r * .16; bend.x /= uAspect;
  vec2 luv = uMouse + local - bend;
  float ca = .004 * k * k * k;
  vec2 cad = vec2(dir.x / uAspect, dir.y) * ca;
  vec3 lens = vec3(tex(luv + cad).r, tex(luv).g, tex(luv - cad).b);

  // outside: slightly desaturated, cooled and darkened (matches the site palette)
  vec3 base = tex(vUv);
  float lum = dot(base, vec3(.299, .587, .114));
  vec3 toned = mix(vec3(lum), base, .55) * vec3(.80, .94, .97) * .72;

  // rim light, specular highlight and a soft shadow ring around the lens
  vec3 n = normalize(vec3(d / r, z + .001));
  vec3 L = normalize(vec3(-.5, .65, .75));
  float spec = pow(max(dot(reflect(-L, n), vec3(0., 0., 1.)), 0.), 60.) * inLens;
  float rim = smoothstep(.72, 1., k) * inLens;
  vec3 rimCol = mix(vec3(.82, .74, .96), vec3(.41, .83, .89), smoothstep(-.8, .8, dir.y));
  float shadow = (1. - smoothstep(r, r + .05, dist)) * (1. - inLens);

  vec3 col = mix(toned * (1. - shadow * .45), lens * (1.02 + .06 * z), inLens);
  col += rimCol * rim * .55 + vec3(spec) * .9;
  gl_FragColor = vec4(col, 1.);
}`;

export default function LensBanner({ src, alt, focusY = 0.62, children }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    import("three").then((THREE) => {
      if (disposed) return;
      const wrap = wrapRef.current, canvas = canvasRef.current;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
      } catch {
        return; // plain <img> stays visible
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      const scene = new THREE.Scene();
      const camera = new THREE.Camera();
      const uniforms = {
        uTex: { value: null },
        uMouse: { value: new THREE.Vector2(0.8, 0.55) },
        uAspect: { value: 1 },
        uRadius: { value: 0.17 },
        uZoom: { value: 0.45 },
        uCover: { value: new THREE.Vector2(1, 1) },
        uOffset: { value: new THREE.Vector2(0, 0) },
      };
      const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

      let imageAspect = 1.5;
      let mobile = false;
      const fit = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        renderer.setSize(w, h, false);
        const a = w / h;
        uniforms.uAspect.value = a;
        uniforms.uRadius.value = w < 700 ? 0.17 : 0.16;
        mobile = w < 700;
        if (a > imageAspect) uniforms.uCover.value.set(1, imageAspect / a);
        else uniforms.uCover.value.set(a / imageAspect, 1);
        const maxY = (1 - uniforms.uCover.value.y) / 2;
        uniforms.uOffset.value.set(0, Math.max(-maxY, Math.min(maxY, focusY - 0.5)));
      };

      new THREE.TextureLoader().load(src, (texture) => {
        if (disposed) return;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        imageAspect = texture.image.width / texture.image.height;
        uniforms.uTex.value = texture;
        fit();
        setReady(true);
      });

      const reduce = prefersReducedMotion();
      const target = new THREE.Vector2(0.8, 0.55);
      let hovering = false, pressed = false, visible = true, raf = 0;
      const start = performance.now();
      const toUv = (e) => {
        const r = wrap.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
      };
      const onMove = (e) => {
        hovering = true;
        target.set(...toUv(e));
      };
      const onLeave = () => {
        hovering = false;
        pressed = false;
      };
      const onDown = (e) => {
        pressed = true;
        target.set(...toUv(e));
      };
      const onUp = () => (pressed = false);
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      wrap.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      const ro = new ResizeObserver(fit);
      ro.observe(wrap);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(wrap);

      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        if (!visible || !uniforms.uTex.value) return;
        const t = (now - start) / 1000;
        // idle drift over the city lights on the right, away from the face; follows the pointer otherwise
        if (!hovering && !reduce) {
          if (mobile) target.set(0.8 + Math.sin(t * 0.35) * 0.06, 0.84 + Math.sin(t * 0.5) * 0.05);
          else target.set(0.8 + Math.sin(t * 0.3) * 0.08, 0.5 + Math.sin(t * 0.45) * 0.16);
        }
        const m = uniforms.uMouse.value;
        const k = reduce ? 1 : 0.12;
        m.x += (target.x - m.x) * k;
        m.y += (target.y - m.y) * k;
        const zoom = pressed ? 0.75 : 0.45; // press and hold to zoom further
        uniforms.uZoom.value += (zoom - uniforms.uZoom.value) * 0.12;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        wrap.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        uniforms.uTex.value?.dispose();
        mat.dispose();
        renderer.dispose();
      };
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [src, focusY]);

  return (
    <div className={`lens-banner${ready ? " is-ready" : ""}`} ref={wrapRef}>
      <img className="lens-banner__img" src={src} alt={alt} />
      <canvas className="lens-banner__canvas" ref={canvasRef} aria-hidden="true" />
      <div className="lens-banner__shade" aria-hidden="true" />
      <div className="lens-banner__content">{children}</div>
    </div>
  );
}

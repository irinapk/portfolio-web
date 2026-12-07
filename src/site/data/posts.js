// Blog posts. Add a new object to POSTS to publish an article.
//
// Fields
//   slug        URL part: /posts/<slug> (lowercase, hyphens)
//   title       article title
//   excerpt     one or two sentences shown on the cards
//   date        "YYYY-MM-DD"
//   category    one of CATEGORIES (drives the card colour and 3D cube)
//   tags        free-form keywords
//   cover       optional image path from /public (e.g. "/images/blog/my-post.jpg"); without it the card draws its own art
//   placeholder true = sample post with outline text. Hidden when SHOW_PLACEHOLDERS is false.
//   content     list of blocks (see BLOCK TYPES below)
//
// BLOCK TYPES
//   { type: "p", text }                       paragraph
//   { type: "h2", text } / { type: "h3", text } headings (h2s also build the "On this page" list)
//   { type: "list", items: [..], ordered }     bullet or numbered list
//   { type: "quote", text, cite }              pull quote
//   { type: "code", lang, code }               code block (copy button included)
//   { type: "image", src, alt, caption }       image (opens nothing, just displays)
//   { type: "callout", title, text }           highlighted note
//
// Reading time is calculated from the text, so you don't have to set it.

// Show placeholder posts (currently only the career story). Set to false to hide them on the live site.
export const SHOW_PLACEHOLDERS = true;

export const CATEGORIES = ["Frontend", "Data viz", "3D & motion", "Career"];

// Colour + cube face labels per category
export const CATEGORY_STYLE = {
  Frontend: { hue: "mint", glyph: "</>" },
  "Data viz": { hue: "sky", glyph: "▦" },
  "3D & motion": { hue: "lilac", glyph: "◆" },
  Career: { hue: "chili", glyph: "→" },
};

const outline = (topic) => [
  {
    type: "callout",
    title: "Placeholder article",
    text: "This is sample content to preview the layout. Replace it with your own writing in src/site/data/posts.js.",
  },
  { type: "p", text: `An opening paragraph goes here: what ${topic} is about, who it is for, and what the reader will take away.` },
  { type: "h2", text: "The problem" },
  {
    type: "p",
    text: "Describe the situation you started from. A short story from a real project usually works better than a definition, so the reader knows why this matters before the details start.",
  },
  { type: "list", items: ["The constraint you had to work with", "What you tried first", "What surprised you"] },
  { type: "h2", text: "What I did" },
  {
    type: "p",
    text: "Walk through the approach step by step. Keep paragraphs short and let code or screenshots carry the details.",
  },
  {
    type: "code",
    lang: "jsx",
    code: `// a short, focused snippet works best
export function Example({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.label}</li>
      ))}
    </ul>
  );
}`,
  },
  { type: "quote", text: "One sentence that sums up the lesson, worth pulling out on its own.", cite: "Irina" },
  { type: "h2", text: "What I'd do differently" },
  { type: "p", text: "Close with the honest part: trade-offs, open questions and what you would try next time." },
];

export const POSTS = [
  {
    slug: "dashboards-at-a-glance",
    title: "Designing dashboards an operator can read at a glance",
    excerpt:
      "Monitoring screens for power plants and steel mills have one job: answer “is everything okay, and if not, where?” in seconds. Here's how I design for that.",
    date: "2026-10-30",
    category: "Data viz",
    tags: ["Dashboards", "Chart.js", "UX"],
    content: [
      {
        type: "p",
        text: "A good chunk of my work has been monitoring systems: emissions and sensor dashboards for steel plants, optimization screens for power generation, pressure monitoring for gas networks. These screens stay open for a whole shift, often on a big monitor across the room. Nobody reads them like a web page. People glance at them, dozens of times an hour, and every glance has to answer the same question: is everything okay, and if not, where should I look?",
      },
      { type: "p", text: "That one question drives almost every design decision below." },
      { type: "h2", text: "Start from the questions, not the data" },
      {
        type: "p",
        text: "Industrial systems produce far more data than any screen can show, and the temptation is to show all of it. Before placing a single chart, I write down the three or four questions the screen must answer, in the operator's words. For an emissions screen that might be: are we inside the legal limit right now, is anything trending toward it, and which sensor is misbehaving?",
      },
      { type: "p", text: "Those questions give you a reading order, and the layout should follow it:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Status first: a strip of key values with their limits, readable from across the room.",
          "Trends second: a few charts that show where those values are heading.",
          "Detail last: tables, logs and breakdowns for when something is actually wrong.",
        ],
      },
      { type: "h2", text: "Make status impossible to miss" },
      {
        type: "p",
        text: "Colour is the fastest signal on a dashboard, which is exactly why it should be reserved. If green, amber and red mean “normal, warning, alarm”, they must never be used for decoration, chart series or brand accents anywhere on the screen. Once red means something, a red element should always be worth looking at.",
      },
      {
        type: "list",
        items: [
          "Never rely on colour alone. Pair it with an icon, a label or a shape, because a meaningful share of people have some form of colour vision deficiency, and monitors in control rooms are not always calibrated.",
          "Show the limit next to the value. “78.4 / 140 ppm” tells you far more than “78.4 ppm” in green.",
          "Draw thresholds on the charts as a line or a shaded band, so a trend approaching the limit is visible before it crosses it.",
        ],
      },
      { type: "h2", text: "Treat numbers as typography" },
      {
        type: "p",
        text: "Most of a monitoring screen is numbers, so small typographic details add up quickly:",
      },
      {
        type: "list",
        items: [
          "Always show units, and keep them visually quieter than the value.",
          "Use tabular figures (font-variant-numeric: tabular-nums) so digits don't jump around as values update.",
          "Keep the same number of decimals for the same measurement everywhere, and right-align numeric table columns.",
          "Show when the data was last updated, and make stale data look stale. A frozen value that still looks fresh is worse than an empty one.",
        ],
      },
      {
        type: "code",
        lang: "css",
        code: `.metric__value {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.metric__unit {
  font-size: 0.7em;
  opacity: 0.6;
  margin-left: 0.25em;
}
/* data older than the refresh interval */
.metric[data-stale="true"] .metric__value {
  opacity: 0.45;
  text-decoration: line-through dotted;
}`,
      },
      { type: "h2", text: "Dense is fine, cluttered is not" },
      {
        type: "p",
        text: "Operators are experts and usually prefer seeing more at once over clicking through tabs. Density works when the structure is clear: group related values in panels, align everything to one grid, and lighten anything that isn't data, like gridlines, borders and axis labels. If a chart has six lines fighting for attention, split it into small multiples that share the same axis instead.",
      },
      { type: "h2", text: "Keep real-time charts fast in Chart.js" },
      {
        type: "p",
        text: "Live sensor charts can hold thousands of points per series and update every few seconds. Chart.js handles this well once you turn off the things a monitoring screen doesn't need:",
      },
      {
        type: "code",
        lang: "js",
        code: `// x axis type "time" needs a date adapter, e.g. chartjs-adapter-date-fns
const chart = new Chart(canvas, {
  type: "line",
  data: {
    datasets: [{ label: "Outlet NOx (ppm)", data: points, pointRadius: 0, borderWidth: 1.5 }],
  },
  options: {
    animation: false, // no tweening on every update
    parsing: false, // data is already [{ x: timestamp, y: value }]
    normalized: true, // points are sorted by x
    scales: { x: { type: "time" } },
    plugins: {
      // draw ~500 representative points instead of every sample
      decimation: { enabled: true, algorithm: "lttb", samples: 500 },
      legend: { display: false },
    },
  },
});

function addPoint(point, maxPoints = 5000) {
  const data = chart.data.datasets[0].data;
  data.push(point);
  if (data.length > maxPoints) data.splice(0, data.length - maxPoints);
  chart.update("none"); // update without animation
}`,
      },
      {
        type: "p",
        text: "For threshold lines and bands, chartjs-plugin-annotation is the simplest option. And if a screen shows many charts, only update the ones that are visible: an IntersectionObserver around each chart is enough.",
      },
      { type: "h2", text: "A checklist before handing it over" },
      {
        type: "list",
        items: [
          "Can someone tell whether everything is normal in under three seconds, from two metres away?",
          "Are warning colours used only for warnings?",
          "Does every value have a unit, and every limit a visible line?",
          "Does stale or missing data look different from live data?",
          "Does the screen still work on the actual monitor it will run on, at its actual resolution?",
        ],
      },
      {
        type: "quote",
        text: "A dashboard is finished when the person using it stops noticing it and only notices what changed.",
      },
    ],
  },
  {
    slug: "sales-to-source-code",
    title: "From the sales desk to source code",
    excerpt:
      "How a marketing and sales background shapes the way I build software, and what I wish I had known when I started coding in 2021.",
    date: "2026-10-22",
    category: "Career",
    tags: ["Career change", "Learning"],
    placeholder: true,
    content: outline("switching careers into web development"),
  },
  {
    slug: "erp-to-react-migration",
    title: "Migrating a legacy ERP to React without stopping the business",
    excerpt:
      "Big-bang rewrites of internal systems tend to fail. Here's the screen-by-screen approach that lets people keep working while the frontend changes underneath them.",
    date: "2026-10-14",
    category: "Frontend",
    tags: ["React", "Migration", "Architecture"],
    content: [
      {
        type: "p",
        text: "Internal systems like ERPs and work-management platforms are used all day, every day, by people who did not ask for a new UI. They know where every button is. That makes rewriting them risky in a way a marketing site never is: if a screen breaks, invoices don't go out and approvals stall.",
      },
      {
        type: "p",
        text: "I've worked on moving a large work-management platform to React, and the approach that works is boring on purpose: replace the old system one screen at a time while both run side by side. This is usually called the strangler fig pattern, after the plant that slowly grows around a tree until it replaces it.",
      },
      { type: "h2", text: "Why not rewrite everything at once" },
      {
        type: "list",
        items: [
          "The old system keeps changing while you rewrite it, so you're chasing a moving target.",
          "Nobody sees value until the very end, which makes the project easy to cancel.",
          "All the risk lands on a single launch day, when every hidden behaviour is discovered at once.",
        ],
      },
      { type: "h2", text: "Build the foundation first" },
      {
        type: "p",
        text: "Before migrating the first screen, it pays to set up the pieces every new screen will share. Otherwise each screen invents its own version and you end up with a second legacy system.",
      },
      {
        type: "list",
        items: [
          "A small component library: tables, forms, date pickers, dialogs and file inputs that match the business's real use cases.",
          "One API client with consistent error handling, loading states and auth headers.",
          "Shared authentication with the legacy app, ideally the same session cookie on the same domain, so users never log in twice.",
          "Clear routing ownership: which URLs the old system serves and which the new app serves.",
        ],
      },
      { type: "h2", text: "Mount React inside the old pages" },
      {
        type: "p",
        text: "You don't need to replace a whole page to start. A legacy page can host a React component in a placeholder element, which lets you modernise the most painful widget (usually a big data table) while the rest of the page stays untouched.",
      },
      {
        type: "code",
        lang: "jsx",
        code: `// In the legacy template:
// <div data-react="OrderTable" data-props='{"status":"open"}'></div>

import { createRoot } from "react-dom/client";
import OrderTable from "./OrderTable";
import ApprovalPanel from "./ApprovalPanel";

const registry = { OrderTable, ApprovalPanel };

document.querySelectorAll("[data-react]").forEach((el) => {
  const Component = registry[el.dataset.react];
  if (!Component) return;
  const props = JSON.parse(el.dataset.props || "{}");
  createRoot(el).render(<Component {...props} />);
});`,
      },
      {
        type: "p",
        text: "When the old page and the new component need to talk, plain browser events keep them decoupled. The legacy code doesn't need to know anything about React:",
      },
      {
        type: "code",
        lang: "js",
        code: `// legacy code, after saving a form
window.dispatchEvent(new CustomEvent("legacy:order-saved", { detail: { id: orderId } }));

// inside a React component
useEffect(() => {
  const onSaved = (e) => refetchOrder(e.detail.id);
  window.addEventListener("legacy:order-saved", onSaved);
  return () => window.removeEventListener("legacy:order-saved", onSaved);
}, [refetchOrder]);`,
      },
      { type: "h2", text: "Pick the order carefully" },
      {
        type: "p",
        text: "List every screen with how often it's used and how much people complain about it. Good first candidates are screens that are used a lot, are mostly read-only and are clearly painful today. They show value quickly and are low-risk if something goes wrong. Leave complex multi-step workflows with lots of edge cases until the foundation has been tested by real users.",
      },
      { type: "h2", text: "Write a parity checklist for every screen" },
      {
        type: "p",
        text: "The bugs in a migration are almost never in the main flow. They're in the behaviours nobody documented because they've always been there:",
      },
      {
        type: "list",
        items: [
          "Permission rules: who can see, edit, approve or delete.",
          "Exports and printing, especially Excel downloads with specific column formats.",
          "File uploads and downloads, including size limits and allowed types.",
          "Validation rules and the exact error messages people are used to.",
          "Keyboard shortcuts, default sort orders and remembered filters.",
          "Edge cases in production data: very long names, empty values, thousands of rows.",
        ],
      },
      { type: "h2", text: "Release gradually and listen" },
      {
        type: "p",
        text: "Put each migrated screen behind a feature flag, start with a small group of users, and give them an easy way to report problems. Keep the old screen reachable for a while so nobody is blocked if something is missing. Once a screen has run without issues for a few weeks, remove the old version for good, because keeping two versions alive forever is how migrations stall.",
      },
      {
        type: "quote",
        text: "A successful migration is one the people using the system barely noticed, apart from things getting faster.",
      },
    ],
  },
  {
    slug: "glass-orb-three-js",
    title: "Building the glass orb on this site with three.js",
    excerpt:
      "One fixed canvas, a studio lit by glowing panels, a fresnel rim shader and scroll keyframes: a behind-the-scenes look at the 3D on my portfolio.",
    date: "2026-10-06",
    category: "3D & motion",
    tags: ["three.js", "Shaders", "React"],
    content: [
      {
        type: "p",
        text: "The glass orb on the home page follows you through the whole site: it sits next to the headline, shrinks into a small moon over the journey timeline, disappears behind the project grid, becomes the core of the skill rings and finally turns into a pair of rings you can spin in the contact section. Here's how it's put together, and a few decisions that made it simpler than it looks.",
      },
      { type: "h2", text: "One canvas behind the whole page" },
      {
        type: "p",
        text: "Instead of a separate 3D canvas per section, there is a single fixed, full-screen canvas behind all the content, with pointer-events turned off so it never blocks clicks. Each section only changes what that one scene shows. That means one WebGL context, one render loop and smooth transitions between sections for free.",
      },
      {
        type: "p",
        text: "three.js is also loaded lazily with a dynamic import(), so the page text renders before the 3D code has even downloaded.",
      },
      {
        type: "code",
        lang: "jsx",
        code: `useEffect(() => {
  let cleanup = () => {};
  import("../scene/OrbScene").then(({ OrbScene }) => {
    const scene = new OrbScene(canvasRef.current);
    cleanup = startLoop(scene);
  });
  return () => cleanup();
}, []);`,
      },
      { type: "h2", text: "A studio without an HDR file" },
      {
        type: "p",
        text: "Glass looks like glass because of what it reflects. The usual approach is an HDR environment map, but those files are large. Instead, the scene builds its own tiny “photo studio”: a dark sphere with a few brightly coloured planes inside it, rendered once into an environment map with PMREMGenerator.",
      },
      {
        type: "code",
        lang: "js",
        code: `const pmrem = new THREE.PMREMGenerator(renderer);
const studio = new THREE.Scene();
studio.add(new THREE.Mesh(
  new THREE.SphereGeometry(20, 32, 16),
  new THREE.MeshBasicMaterial({ color: 0x081012, side: THREE.BackSide }),
));

// glowing panels = soft boxes; values above 1 make them extra bright
const panel = (color, w, h, position, intensity) => {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }),
  );
  mesh.position.set(...position);
  mesh.lookAt(0, 0, 0);
  studio.add(mesh);
};
panel(0x69d4e2, 9, 9, [-9, 2, 5], 1.6); // mint key light
panel(0xd0bdf4, 7, 7, [9, -2, 4], 1.3); // lilac fill
panel(0xffffff, 12, 1.4, [0, 10, 3], 3.2); // white strip on top

scene.environment = pmrem.fromScene(studio, 0.02).texture;`,
      },
      {
        type: "p",
        text: "The colours of those panels are the site's palette, which is why the reflections always match the page.",
      },
      { type: "h2", text: "Why I didn't use real transmission" },
      {
        type: "p",
        text: "MeshPhysicalMaterial supports physically based transmission, and it was my first attempt. It looked different on different GPUs, and it can only refract what's inside the WebGL canvas, not the HTML text around it. A semi-transparent material with a clear coat, very low roughness and a strong environment map gives a reliable glassy look, and a glowing faceted shape inside the orb gives it depth.",
      },
      {
        type: "code",
        lang: "js",
        code: `const glass = new THREE.MeshPhysicalMaterial({
  color: 0x1c6670,
  roughness: 0.05,
  metalness: 0.15,
  clearcoat: 1,
  clearcoatRoughness: 0.03,
  envMapIntensity: 2.4,
  transparent: true,
  opacity: 0.62,
  depthWrite: false,
});`,
      },
      { type: "h2", text: "The rim light is a tiny shader" },
      {
        type: "p",
        text: "The bright mint-to-lilac edge comes from a fresnel effect: surfaces that face away from the camera glow more. It's a second, slightly larger sphere with additive blending and a few lines of GLSL.",
      },
      {
        type: "code",
        lang: "glsl",
        code: `// fragment shader
uniform float uOpacity;
varying vec3 vNormal;
varying vec3 vView;

void main() {
  float fresnel = pow(1.0 - abs(dot(vNormal, vView)), 2.6);
  vec3 color = mix(vec3(0.82, 0.74, 0.96), vec3(0.41, 0.83, 0.89), smoothstep(-0.6, 0.7, vNormal.y));
  gl_FragColor = vec4(color * fresnel * 1.5, fresnel * uOpacity);
}`,
      },
      { type: "h2", text: "Scroll keyframes" },
      {
        type: "p",
        text: "Each section defines a target state for the scene: position, scale, how visible the rings are, whether the skill labels show. Those states are pinned to scroll positions measured from the real layout, and the current state is interpolated between the two keyframes around the scroll position.",
      },
      {
        type: "p",
        text: "Two details make it feel smooth. Interpolation uses smoothstep instead of a straight line, so the orb eases in and out of each section. And the scene doesn't jump to the target; it chases it with frame-rate independent damping, so it behaves the same on a 60 Hz laptop and a 120 Hz phone.",
      },
      {
        type: "code",
        lang: "js",
        code: `const smoothstep = (t) => t * t * (3 - 2 * t);

function sample(keyframes, y) {
  // find the two keyframes around y and blend their states
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i], b = keyframes[i + 1];
    if (y <= b.y) {
      const t = smoothstep(Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y))));
      const out = {};
      for (const key in a.state) out[key] = a.state[key] + (b.state[key] - a.state[key]) * t;
      return out;
    }
  }
  return keyframes[keyframes.length - 1].state;
}

// every frame
const k = 1 - Math.exp(-dt * 5); // same feel at any frame rate
for (const key in target) current[key] += (target[key] - current[key]) * k;`,
      },
      {
        type: "p",
        text: "Sections with a lot of content, like the project grid, simply have a keyframe where the orb's scale is zero. That turned out to be the easiest way to keep 3D from ever sitting on top of text people need to read.",
      },
      { type: "h2", text: "Labels are HTML, not 3D text" },
      {
        type: "p",
        text: "The skill chips that ride the orbit rings are ordinary HTML elements. Every frame, a point on each ring is projected to screen coordinates and the chip is moved there with a CSS transform. That keeps the text sharp at any size, selectable and readable by screen readers, and it costs almost nothing.",
      },
      {
        type: "code",
        lang: "js",
        code: `const v = new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
  .applyMatrix4(ring.matrixWorld)
  .project(camera);

const x = (v.x * 0.5 + 0.5) * window.innerWidth;
const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
chip.style.transform = \`translate(\${x}px, \${y}px) translate(-50%, -50%)\`;`,
      },
      { type: "h2", text: "Being a good guest on someone's device" },
      {
        type: "list",
        items: [
          "Pixel ratio is capped (1.5 on phones, 2 on desktop), since rendering at 3× costs a lot and looks the same.",
          "With prefers-reduced-motion, the scene still shows but stops drifting and jumps straight to each section's state.",
          "If WebGL isn't available, a CSS gradient orb takes its place, so the layout never breaks.",
        ],
      },
    ],
  },
  {
    slug: "vue-after-react",
    title: "Picking up Vue 3 after years of React",
    excerpt:
      "A practical map from React concepts to their Vue 3 equivalents, plus the reactivity gotchas that tripped me up when I switched for a project.",
    date: "2026-09-25",
    category: "Frontend",
    tags: ["Vue", "React"],
    content: [
      {
        type: "p",
        text: "Most of my work has been in React, so when a project called for Vue 3, I expected a steep learning curve. It turned out the concepts map closely. What takes adjusting is the mental model of reactivity. This is the cheat sheet I wish I'd had on day one.",
      },
      { type: "h2", text: "The same component, twice" },
      {
        type: "code",
        lang: "jsx",
        code: `// React
function Counter({ step = 1 }) {
  const [count, setCount] = useState(0);
  const doubled = useMemo(() => count * 2, [count]);
  return <button onClick={() => setCount(count + step)}>{count} ({doubled})</button>;
}`,
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- Vue 3 -->
<script setup>
import { ref, computed } from "vue";

const props = defineProps({ step: { type: Number, default: 1 } });
const count = ref(0);
const doubled = computed(() => count.value * 2);
</script>

<template>
  <button @click="count += props.step">{{ count }} ({{ doubled }})</button>
</template>`,
      },
      {
        type: "p",
        text: "The biggest difference is invisible here: in React, the whole function runs again on every render. In Vue, script setup runs once, and Vue tracks exactly which values each part of the template depends on. There are no dependency arrays, and no rules about where hooks can be called.",
      },
      { type: "h2", text: "A quick translation table" },
      {
        type: "list",
        items: [
          "useState → ref() for single values, reactive() for objects.",
          "useMemo → computed(), which is cached and recalculates only when its dependencies change.",
          "useEffect → watch() for a specific source, or watchEffect() to track whatever it reads; onMounted / onUnmounted for lifecycle.",
          "props.children → slots, with named slots instead of render props.",
          "Callback props → emits, declared with defineEmits().",
          "Controlled inputs → v-model, including on your own components.",
          "Custom hooks → composables: plain functions starting with use that return refs.",
          "Conditional rendering → v-if (adds/removes) or v-show (toggles display); lists → v-for with :key.",
        ],
      },
      { type: "h2", text: "Gotchas that bit me" },
      { type: "h3", text: "Forgetting .value" },
      {
        type: "p",
        text: "A ref is a box. In script you read and write count.value; in the template Vue unwraps it for you and you write count. Mixing these up is the most common bug when you're starting out.",
      },
      { type: "h3", text: "Destructuring reactive objects" },
      {
        type: "p",
        text: "Destructuring a reactive() object gives you plain values that no longer update. Use toRefs() when you need to pull properties out, or simply use ref() for everything, which is what many teams do.",
      },
      {
        type: "code",
        lang: "js",
        code: `const form = reactive({ name: "", email: "" });

const { name } = form; // ✗ just a string now, not reactive
const { email } = toRefs(form); // ✓ email.value stays in sync with form.email`,
      },
      { type: "h3", text: "v-model on your own components" },
      {
        type: "p",
        text: "v-model on a component means “pass modelValue and listen for update:modelValue”. Since Vue 3.4, defineModel() writes that boilerplate for you:",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- DatePicker.vue -->
<script setup>
const model = defineModel(); // the value bound with v-model
</script>

<template>
  <input type="date" v-model="model" />
</template>

<!-- usage -->
<DatePicker v-model="filters.from" />`,
      },
      { type: "h3", text: "watch doesn't run immediately" },
      {
        type: "p",
        text: "Unlike useEffect, watch() only fires when the source changes, not on mount. Pass { immediate: true } if you need the first run, or use watchEffect(), which runs right away and tracks whatever it reads.",
      },
      { type: "h2", text: "What I liked" },
      {
        type: "list",
        items: [
          "Single-file components keep template, logic and scoped styles together without extra libraries.",
          "computed() caching means far fewer performance tweaks than useMemo and useCallback.",
          "Composables feel like hooks without the rules of hooks.",
        ],
      },
      {
        type: "p",
        text: "If you know React well, give yourself a week of building small things in Vue and the syntax stops being in the way. The skills that matter, like component boundaries, data flow and state ownership, carry over completely.",
      },
    ],
  },
  {
    slug: "typescript-graphql-admin",
    title: "TypeScript + GraphQL in a small admin panel",
    excerpt:
      "Generating types straight from the GraphQL schema means the compiler catches broken queries before anyone opens the page. Here's a minimal setup.",
    date: "2026-09-12",
    category: "Frontend",
    tags: ["TypeScript", "GraphQL"],
    content: [
      {
        type: "p",
        text: "Admin panels are mostly forms and tables over an API, which makes them a perfect fit for typed GraphQL. When the frontend's types come straight from the server's schema, renaming a field or changing a type shows up as a compile error instead of a blank cell in production. I worked this way on an admin platform built with React, TypeScript and GraphQL, and this is the setup I'd use again.",
      },
      { type: "h2", text: "Generate types from the schema" },
      {
        type: "p",
        text: "GraphQL Code Generator reads your schema and every query in your code, then generates exact TypeScript types for each one. With the client preset, it also gives you a typed graphql() function, so you don't import generated types by hand.",
      },
      { type: "code", lang: "bash", code: `npm install -D @graphql-codegen/cli @graphql-codegen/client-preset` },
      {
        type: "code",
        lang: "ts",
        code: `// codegen.ts
import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:4000/graphql",
  documents: ["src/**/*.{ts,tsx}"],
  ignoreNoDocuments: true,
  generates: {
    "./src/gql/": {
      preset: "client",
      config: { enumsAsTypes: true }, // enums become string unions
    },
  },
};

export default config;`,
      },
      {
        type: "p",
        text: "Add \"codegen\": \"graphql-codegen --watch\" to your package.json scripts and keep it running next to the dev server.",
      },
      { type: "h2", text: "Write queries, get types for free" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useQuery } from "@apollo/client";
import { graphql } from "../gql";

const UsersQuery = graphql(\`
  query Users($first: Int!, $status: UserStatus) {
    users(first: $first, status: $status) {
      id
      name
      email
      status
      createdAt
    }
  }
\`);

export function UsersTable() {
  // data and variables are fully typed from the query above
  const { data, loading } = useQuery(UsersQuery, { variables: { first: 50, status: "ACTIVE" } });
  if (loading) return <TableSkeleton />;
  return (
    <table>
      <tbody>
        {data?.users.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td><StatusBadge status={u.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}`,
      },
      {
        type: "p",
        text: "Misspell a field in the query and codegen fails. Use a field you didn't request and TypeScript complains. Pass a status the schema doesn't allow and the variables don't type-check.",
      },
      { type: "h2", text: "Let the compiler check every status" },
      {
        type: "p",
        text: "Admin UIs are full of statuses: active, suspended, pending review. With enums generated as string unions, an exhaustive switch makes TypeScript tell you about every place that needs updating when the backend adds a new one.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import type { UserStatus } from "../gql/graphql";

function statusLabel(status: UserStatus): string {
  switch (status) {
    case "ACTIVE":
      return "Active";
    case "SUSPENDED":
      return "Suspended";
    case "PENDING":
      return "Pending review";
    default: {
      // a new status added to the schema makes this line fail to compile
      const unhandled: never = status;
      return unhandled;
    }
  }
}`,
      },
      { type: "h2", text: "Small habits that help" },
      {
        type: "list",
        items: [
          "Respect nullability. If the schema says a field can be null, the generated type says so too; handle it in the UI instead of reaching for the ! operator.",
          "Use fragments for components. A row component can declare exactly the fields it needs as a fragment, and the parent query just includes it.",
          "Type your form values from the mutation's input type, so form fields and the API can't drift apart.",
          "Run codegen in CI and fail the build if the generated files change. That catches schema changes nobody regenerated for.",
        ],
      },
      {
        type: "quote",
        text: "The best bug report is the one the compiler writes before anyone opens the page.",
      },
    ],
  }
];

/** Posts visible on the site, newest first. */
export function getPosts() {
  return POSTS.filter((p) => SHOW_PLACEHOLDERS || !p.placeholder).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug) || null;
}

/** Rough reading time from all text in the post (≈200 words per minute). */
export function readingMinutes(post) {
  const text = post.content
    .map((b) => [b.text, b.code, b.title, b.caption, ...(b.items || [])].filter(Boolean).join(" "))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}

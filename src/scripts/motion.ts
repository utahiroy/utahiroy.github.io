/*
  動きの本体。
  html[data-motion]はBaseLayoutのheadで付ける。ここが動かなかったときは、headの安全装置が3秒で外す。
*/
import Lenis from "lenis";

const root = document.documentElement;
const full = root.dataset.motion === "full";
root.dataset.motionReady = "";

const touch = matchMedia("(hover: none), (max-width: 767px)").matches;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOutQuad = (e: number) => (e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e);
const $$ = <T extends Element>(q: string) => [...document.querySelectorAll<T>(q)];

/* なめらかなスクロール。タッチの端末は標準のまま */
const lenis = full && !touch ? new Lenis({ lerp: 0.085 }) : null;
/* タッチの端末で、写真の動きをCSS（motion.cssの3）に任せられるか */
const byCss = touch && CSS.supports("animation-timeline: view()");

/* 画面に入ったら現れる */
const enter = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-view"); }),
  { rootMargin: "0px 0px -10% 0px" },
);
$$(".sp, .up, .stack").forEach((el) => enter.observe(el));

/* 見出しと層の図は、画面の下へ完全に出てから元へ戻し、もう一度下りてきたときに再び動かす */
if (full) {
  const leave = new IntersectionObserver(
    (es) => es.forEach((e) => { if (!e.isIntersecting && e.boundingClientRect.top >= innerHeight) e.target.classList.remove("is-view"); }),
    { rootMargin: "0px 0px 60px 0px" },
  );
  $$(".sp, .stack").forEach((el) => leave.observe(el));
}

/* 流れる帯は、画面の外では止める */
const away = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-away", !e.isIntersecting)));
$$(".flow-wrap").forEach((el) => away.observe(el));

/* 写真は、画面に入る前に読み込みと展開を済ませる。まとめて展開すると引っかかるので、1枚ずつ順に行う */
const queue: HTMLImageElement[] = [];
let decoding = false;
const decodeNext = () => {
  const img = queue.shift();
  decoding = !!img;
  if (!img) return;
  img.loading = "eager";
  img.decode().catch(() => {}).finally(() => setTimeout(decodeNext, 40));
};
const near = new IntersectionObserver(
  (es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const img = e.target as HTMLImageElement;
    near.unobserve(img);
    queue.push(img);
    if (!decoding) decodeNext();
  }),
  { rootMargin: "90% 0px" },
);
$$<HTMLImageElement>("main img").forEach((img) => near.observe(img));

/* 30度の軸に沿って動く写真と、写真の壁。場所は先に測っておき、スクロールの間は測り直さない */
const RAD = Math.PI / 6;
const moving = full && !byCss;
const diags = moving
  ? $$<HTMLElement>(".diag").map((el) => ({ el, host: el.closest<HTMLElement>("[data-diag-host]")!, x: 0, y: 0, top: 0 }))
  : [];
const walls = moving
  ? $$<HTMLElement>(".wall").map((el) => ({ el, cols: [...el.querySelectorAll<HTMLElement>(".wall-col")], imgs: [...el.querySelectorAll<HTMLElement>("img")], top: 0, height: 0 }))
  : [];
/* 写真の帯（広がりながら、中の写真が遅れて動く）と、横に流れる列（pages.css） */
const bands = moving
  ? $$<HTMLElement>(".band").map((el) => ({ el, box: el.querySelector<HTMLElement>(".band-box")!, img: el.querySelector<HTMLElement>("img")!, top: 0, height: 0 }))
  : [];
const strips = moving ? $$<HTMLElement>(".strip").map((el) => ({ el, rows: [...el.querySelectorAll<HTMLElement>(".strip-row")], top: 0, height: 0 })) : [];
const slides = moving ? $$<HTMLElement>(".slide").map((el) => ({ el, img: el.querySelector<HTMLElement>("img")!, top: 0, height: 0 })) : [];
let vh = innerHeight;
let vw = innerWidth;
let max = 0;

const measure = () => {
  vh = innerHeight;
  vw = innerWidth;
  max = root.scrollHeight - vh;
  for (const d of diags) {
    const dist = d.host.offsetWidth * Number(d.el.dataset.distance ?? 0.4);
    const dir = d.el.dataset.dir ?? "lowerRight";
    d.x = dist * Math.cos(RAD) * (dir.endsWith("Left") ? -1 : 1);
    d.y = dist * Math.sin(RAD) * (dir.startsWith("upper") ? -1 : 1);
    d.top = d.host.getBoundingClientRect().top + scrollY;
  }
  for (const w of [...walls, ...bands, ...strips, ...slides]) {
    const r = w.el.getBoundingClientRect();
    w.top = r.top + scrollY;
    w.height = r.height;
  }
};

/* ヘッダーと読み進みの輪 */
const hdr = document.querySelector<HTMLElement>(".hdr");
const ring = document.querySelector<SVGCircleElement>(".hdr-top .ring");
const sheet = document.querySelector<HTMLElement>(".sheet");
const menu = document.querySelector<HTMLButtonElement>(".hdr-menu");
let small = false;

/* 画面の近くにある間だけ、動かすための面を用意する（pages.cssのis-live）。遠い写真の分まで用意すると、メモリーを使いすぎる */
const live = (el: HTMLElement, p: number) => {
  const on = p > -0.15 && p < 1.15;
  if (on !== el.classList.contains("is-live")) el.classList.toggle("is-live", on);
  return on;
};

function draw(y: number) {
  for (const d of diags) {
    const e = clamp((vh - d.top + y) / vh, 0, 2);
    const k = e < 1 ? 1 - easeInOutQuad(e) : -(1 - easeInOutQuad(e));
    d.el.style.transform = `translate3d(${(d.x * k).toFixed(2)}px, ${(d.y * k).toFixed(2)}px, 0)`;
  }
  for (const w of walls) {
    const p = (vh - w.top + y) / (w.height + vh);
    if (p < 0 || p > 1) continue;
    const move = p * vw * 0.12;
    w.cols.forEach((c, i) => { c.style.transform = `translate3d(0, ${(i % 2 ? move : -move).toFixed(2)}px, 0)`; });
    if (!touch) w.imgs.forEach((img) => { img.style.transform = `translate3d(0, ${(-30 * p).toFixed(2)}px, 0)`; });
  }
  for (const b of bands) {
    const p = (vh - b.top + y) / (b.height + vh);
    if (!live(b.el, p)) continue;
    const e = 1 - (1 - clamp(p / 0.45, 0, 1)) ** 2;
    b.box.style.transform = `scale(${(0.88 + 0.12 * e).toFixed(4)})`;
    b.img.style.transform = `translate3d(0, ${(-6 + 10 * p).toFixed(3)}%, 0)`;
  }
  for (const s of slides) {
    const p = (vh - s.top + y) / (s.height + vh);
    if (live(s.el, p)) s.img.style.transform = `translate3d(0, ${(-12 + 12 * p).toFixed(3)}%, 0)`;
  }
  for (const s of strips) {
    const p = (vh - s.top + y) / (s.height + vh);
    if (!live(s.el, p)) continue;
    s.rows.forEach((r, i) => { r.style.transform = `translate3d(${((i % 2 ? -26 + 24 * p : -2 - 24 * p) * vw / 100).toFixed(2)}px, 0, 0)`; });
  }
  if (ring) ring.style.strokeDashoffset = (1 - (max > 0 ? clamp(y / max, 0, 1) : 0)).toFixed(4);
  if (y >= 100 !== small) { small = !small; hdr?.classList.toggle("is-small", small); }
}

/*
  1コマごとの処理。マウスの端末はLenisがスクロール自体をなめらかにするので、同じコマの中で位置を合わせる。
  タッチの端末は、指を離したあとも残りを少しずつ詰める。止まったら処理も止める。
*/
let pos = scrollY;
let last = 0;
let running = false;
const frame = (now: number) => {
  const dt = Math.min(now - last, 50);
  last = now;
  if (lenis) {
    lenis.raf(now);
    if (lenis.animatedScroll !== pos) { pos = lenis.animatedScroll; draw(pos); }
    requestAnimationFrame(frame);
    return;
  }
  const goal = scrollY;
  pos = full ? pos + (goal - pos) * (1 - Math.exp(-dt / 70)) : goal;
  if (Math.abs(goal - pos) < 0.2) pos = goal;
  draw(pos);
  running = pos !== goal;
  if (running) requestAnimationFrame(frame);
};
const wake = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

measure();
draw(pos);
if (lenis) requestAnimationFrame(frame); else addEventListener("scroll", wake, { passive: true });
new ResizeObserver(() => { measure(); draw(pos); }).observe(document.body);
addEventListener("resize", () => { measure(); draw(pos); }, { passive: true });

document.querySelector(".hdr-top")?.addEventListener("click", () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.6, easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2) });
  else scrollTo({ top: 0, behavior: full ? "smooth" : "auto" });
});

/* 開くと詳しい説明が出る行。高さを動かして、なめらかに開け閉めする */
$$<HTMLDetailsElement>("details.fold").forEach((d) => {
  const body = d.querySelector<HTMLElement>(".fold-body");
  if (!body) return;
  let run: Animation | null = null;
  d.querySelector("summary")!.addEventListener("click", (e) => {
    if (!full) return;
    e.preventDefault();
    const opening = !d.open || d.classList.contains("is-shut");
    const h = d.open ? body.getBoundingClientRect().height : 0;
    run?.cancel();
    d.open = true;
    d.classList.toggle("is-shut", !opening);
    const to = opening ? body.scrollHeight : 0;
    run = body.animate([{ height: `${h}px`, opacity: opening ? 0 : 1 }, { height: `${to}px`, opacity: opening ? 1 : 0 }], { duration: opening ? 620 : 420, easing: "cubic-bezier(0.19, 0.8, 0.22, 1)", fill: "forwards" });
    run.onfinish = () => { if (!opening) { d.open = false; d.classList.remove("is-shut"); } run?.cancel(); run = null; };
  });
});

/* ページの中のリンクは、なめらかに移動する */
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const to = document.getElementById(a.hash.slice(1));
  if (!to) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(to, { offset: -40, duration: 1.5, easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2) });
  else to.scrollIntoView({ behavior: full ? "smooth" : "auto" });
  history.replaceState(null, "", a.hash);
}));

/* 写真を大きく見ている間は、後ろのページを止める */
root.addEventListener("scroll-lock", (e) => {
  const on = (e as CustomEvent<boolean>).detail;
  root.style.overflow = on ? "hidden" : "";
  if (on) lenis?.stop(); else lenis?.start();
});

/* メニュー */
const setMenu = (open: boolean) => {
  if (!sheet || !menu) return;
  sheet.classList.toggle("is-open", open);
  sheet.inert = !open;
  $$<HTMLElement>("main, footer").forEach((el) => { el.inert = open; });
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? menu.dataset.close! : menu.dataset.open!;
  root.style.overflow = open ? "hidden" : "";
  if (open) lenis?.stop(); else lenis?.start();
};
if (sheet) sheet.inert = true;
menu?.addEventListener("click", () => setMenu(!sheet!.classList.contains("is-open")));
addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet?.classList.contains("is-open")) { setMenu(false); menu?.focus(); } });

/* 言語の切り替え：今の位置（?と#）を引き継ぐ */
$$<HTMLAnchorElement>("[data-lang-toggle]").forEach((a) => a.addEventListener("click", () => {
  a.href = a.getAttribute("href")!.split(/[?#]/)[0] + location.search + location.hash;
}));

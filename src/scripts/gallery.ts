/*
  写真ページの操作。
  1. 写真を押すと、その場所から広がって大きく出る。矢印キー、左右の払い、ボタンで前後へ送り、Escか下への払いで元の場所へ戻る。
  2. 下の章の帯は、いま見ている章に印が滑る。
*/
const full = document.documentElement.dataset.motion === "full";
const ease = "cubic-bezier(0.19, 0.8, 0.22, 1)";

const dlg = document.querySelector<HTMLDialogElement>(".lb")!;
const stage = dlg.querySelector<HTMLElement>(".lb-stage")!;
const big = stage.querySelector("img")!;
const [cap, count] = dlg.querySelectorAll<HTMLElement>(".lb-cap span");
const items = [...document.querySelectorAll<HTMLButtonElement>("[data-lb]")];
let at = 0;
let busy = false;
let waiting = 0;

const thumb = (i: number) => items[i].querySelector("img")!;
const load = (i: number) => { const im = new Image(); im.src = items[i].dataset.full!; return im.decode().catch(() => {}); };

function show(i: number) {
  at = (i + items.length) % items.length;
  const t = thumb(at);
  big.src = t.currentSrc || t.src;
  big.alt = t.alt;
  big.width = t.width; big.height = t.height;
  big.style.setProperty("--ar", String(Number(t.getAttribute("width")) / Number(t.getAttribute("height"))));
  const now = at;
  load(now).then(() => { if (now === at && dlg.open) big.src = items[now].dataset.full!; });
  load((at + 1) % items.length); load((at - 1 + items.length) % items.length);
  const f = items[at].closest("figure")!.querySelectorAll("figcaption span");
  cap.textContent = f[0]?.textContent ?? "";
  count.textContent = `${at + 1} / ${items.length}`;
}

/** 小さい写真の枠と、大きい写真の枠の差を、動きに直す */
function from(i: number) {
  const a = items[i].getBoundingClientRect();
  const b = big.getBoundingClientRect();
  if (!b.width || a.bottom < 0 || a.top > innerHeight) return { opacity: 0, transform: "scale(0.94)" };
  const s = a.width / b.width;
  return { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${s})`, transformOrigin: "0 0", opacity: 1 };
}

async function open(i: number) {
  show(i);
  dlg.showModal();
  document.documentElement.dispatchEvent(new CustomEvent("scroll-lock", { detail: true }));
  if (full) big.animate([from(at), { transform: "none", transformOrigin: "0 0", opacity: 1 }], { duration: 650, easing: ease });
}

async function close() {
  if (busy) return;
  busy = true;
  waiting = 0;
  dlg.classList.add("is-closing");
  const r = items[at].getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) items[at].scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
  if (full) {
    await big.animate([{ transform: big.style.transform || "none", transformOrigin: "0 0" }, from(at)], { duration: 480, easing: ease, fill: "forwards" }).finished.catch(() => {});
  }
  dlg.close();
  dlg.classList.remove("is-closing");
  big.getAnimations().forEach((a) => a.cancel());
  big.style.transform = "";
  document.documentElement.dispatchEvent(new CustomEvent("scroll-lock", { detail: false }));
  items[at].focus({ preventScroll: true });
  busy = false;
}

async function go(d: number) {
  if (busy) { waiting = d; return; }
  busy = true;
  if (full) await big.animate([{ transform: big.style.transform || "none", opacity: 1 }, { transform: `translateX(${d * -90}px)`, opacity: 0 }], { duration: 190, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
  big.getAnimations().forEach((a) => a.cancel());
  big.style.transform = "";
  show(at + d);
  if (full) big.animate([{ transform: `translateX(${d * 90}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, easing: ease });
  busy = false;
  if (waiting) { const w = waiting; waiting = 0; go(w); }
}

items.forEach((b, i) => b.addEventListener("click", () => open(i)));
dlg.querySelector(".lb-close")!.addEventListener("click", close);
dlg.querySelector(".lb-prev")!.addEventListener("click", () => go(-1));
dlg.querySelector(".lb-next")!.addEventListener("click", () => go(1));
dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); });
stage.addEventListener("click", (e) => { if (e.target === stage) close(); });

/* 指で払う：左右で前後、下で閉じる */
let sx = 0, sy = 0, held = false;
const back = () => { held = false; big.animate([{ transform: big.style.transform || "none" }, { transform: "none" }], { duration: 300, easing: ease }); big.style.transform = ""; };
/* 2本目の指が触れたら、払う操作をやめて、端末の拡大に任せる */
stage.addEventListener("pointerdown", (e) => { if (!e.isPrimary) { if (held) back(); return; } if (e.pointerType === "mouse" || busy || (visualViewport?.scale ?? 1) > 1.05) return; held = true; sx = e.clientX; sy = e.clientY; stage.setPointerCapture(e.pointerId); });
stage.addEventListener("pointermove", (e) => {
  if (!held) return;
  const x = e.clientX - sx, y = e.clientY - sy;
  big.style.transform = Math.abs(x) > Math.abs(y) ? `translateX(${x}px)` : `translateY(${Math.max(0, y)}px)`;
});
const up = (e: PointerEvent) => {
  if (!held) return;
  held = false;
  const x = e.clientX - sx, y = e.clientY - sy;
  if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)) go(x < 0 ? 1 : -1);
  else if (y > 90) close();
  else back();
};
stage.addEventListener("pointerup", up);
stage.addEventListener("pointercancel", () => { if (held) back(); });

/* 章の帯 */
const bar = document.querySelector<HTMLElement>(".chapters")!;
const inner = bar.querySelector<HTMLElement>(".chapters-in")!;
const mark = bar.querySelector<HTMLElement>(".chapters-mark")!;
const links = [...bar.querySelectorAll<HTMLAnchorElement>("a")];
const heads = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
let current = -1;
const setChapter = (i: number) => {
  if (i === current) return;
  current = i;
  links.forEach((a, k) => (k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  if (i < 0) return;
  const a = links[i];
  mark.style.transform = `translateX(${a.offsetLeft}px)`; mark.style.width = `${a.offsetWidth}px`;
  inner.scrollTo({ left: a.offsetLeft - (inner.clientWidth - a.offsetWidth) / 2, behavior: full ? "smooth" : "auto" });
};
const seen = new Set<Element>();
const spy = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
  const i = heads.findIndex((h) => seen.has(h));
  bar.classList.toggle("is-on", i >= 0);
  if (i >= 0) setChapter(i);
}, { rootMargin: "-45% 0px -54% 0px" });
heads.forEach((h) => spy.observe(h));

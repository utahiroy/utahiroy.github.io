/*
  旅の地球儀。陸は点と海岸線で描く。
  座標は Natural Earth（公有の地図データ）から作った（data/land-dots.json と data/land-lines.json。緯度と経度を10倍した整数が交互に並ぶ）。
*/
import land from "../data/land-dots.json";
import coast from "../data/land-lines.json";

type Vec = [number, number, number];
type Place = { name: string; v: Vec };
const RAD = Math.PI / 180;
const vec = (lat: number, lon: number): Vec => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const box = document.querySelector<HTMLElement>("[data-globe]");
const pen = box?.querySelector("canvas")?.getContext("2d");
if (box && pen) start(box, pen);

function start(box: HTMLElement, g: CanvasRenderingContext2D) {
  const full = document.documentElement.dataset.motion === "full";
  const canvas = g.canvas;
  const dots = new Float32Array((land.length / 2) * 3);
  for (let i = 0; i < land.length; i += 2) dots.set(vec(land[i] / 10, land[i + 1] / 10), (i / 2) * 3);

  const lines = (coast as number[][]).map((l) => { const v = new Float32Array((l.length / 2) * 3); for (let i = 0; i < l.length; i += 2) v.set(vec(l[i] / 10, l[i + 1] / 10), (i / 2) * 3); return v; });

  const items = [...document.querySelectorAll<HTMLElement>("[data-trip]")];
  const links = [...box.querySelectorAll<HTMLAnchorElement>(".trips-nav a")];
  /* 旅ごとに、場所の真ん中が正面に来る向きと、場所どうしが離れて見える拡大率を決めておく */
  const trips = items.map((el) => {
    const places = (JSON.parse(el.dataset.trip!) as [string, number, number][]).map(([name, lat, lon]): Place => ({ name, v: vec(lat, lon) }));
    const m = places.reduce<Vec>((a, p) => [a[0] + p.v[0], a[1] + p.v[1], a[2] + p.v[2]], [0, 0, 0]);
    const len = Math.hypot(...m);
    const spread = Math.max(...places.map((p) => Math.acos(clamp((p.v[0] * m[0] + p.v[1] * m[1] + p.v[2] * m[2]) / len, -1, 1))));
    return { places, lat: Math.asin(m[1] / len) / RAD, lon: Math.atan2(m[0], m[2]) / RAD, zoom: Number(el.dataset.zoom) || clamp(0.42 / (spread + 0.03), 1.15, 4.6) };
  });

  let now = 0;
  let lat = 20, lon = trips[0].lon - 70, zoom = 0.92, shown = 0;
  let dragLon = 0, dragLat = 0, held = false, px = 0, py = 0;
  let W = 0, H = 0, raf = 0, visible = false, last = 0, drawn = 0;

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
    draw(performance.now());
  };

  const draw = (t: number) => {
    /* 広い画面では、円い窓の中で地球を拡大する。スマホは横いっぱいに出し、下の端を薄くする（pages.css） */
    const round = W < H * 1.15;
    const L = Math.min(W * 0.48, H * 0.47);
    const R = L * zoom;
    const cx = W / 2, cy = round ? H / 2 : H * 0.55;
    const a = (lon + dragLon) * RAD, b = clamp(lat + dragLat, -80, 80) * RAD;
    const sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b);
    const turn = (x: number, y: number, z: number): Vec => { const x1 = x * ca - z * sa, z1 = x * sa + z * ca; return [x1, y * cb - z1 * sb, y * sb + z1 * cb]; };
    g.clearRect(0, 0, W, H);
    g.save();
    if (round) { g.beginPath(); g.arc(cx, cy, Math.min(L, R), 0, 7); g.fillStyle = "rgba(255,255,255,0.045)"; g.fill(); g.clip(); }
    if (R < Math.hypot(W, H) / 2) { g.beginPath(); g.arc(cx, cy, R, 0, 7); g.strokeStyle = "rgba(209,215,199,0.22)"; g.lineWidth = 1; g.stroke(); }
    /* 手前の点ほど大きく、明るくする。明るさは3段階にまとめて描く */
    const s = clamp(R / 260, 1, 2.6);
    for (let band = 0; band < 3; band++) {
      g.beginPath();
      for (let i = 0; i < dots.length; i += 3) {
        const [x, y, z] = turn(dots[i], dots[i + 1], dots[i + 2]);
        if (z <= 0.02 || (z > 0.66 ? 2 : z > 0.33 ? 1 : 0) !== band) continue;
        const X = cx + x * R, Y = cy - y * R;
        if (X < -4 || Y < -4 || X > W + 4 || Y > H + 4) continue;
        const r = s * (0.55 + z * 0.5);
        g.moveTo(X + r, Y); g.arc(X, Y, r, 0, 7);
      }
      g.fillStyle = `rgba(179,189,163,${[0.2, 0.34, 0.5][band]})`; g.fill();
    }
    g.beginPath();
    for (const l of lines) {
      let pen = false;
      for (let i = 0; i < l.length; i += 3) {
        const [x, y, z] = turn(l[i], l[i + 1], l[i + 2]);
        if (z < 0.01) { pen = false; continue; }
        if (pen) g.lineTo(cx + x * R, cy - y * R); else g.moveTo(cx + x * R, cy - y * R);
        pen = true;
      }
    }
    g.strokeStyle = "rgba(209,215,199,0.5)"; g.lineWidth = clamp(R / 700, 0.7, 1.4); g.lineJoin = "round"; g.stroke();
    /* ほかの旅の場所は小さい点、いまの旅の場所は輪と名前を付ける */
    trips.forEach((trip, k) => { if (k !== now) trip.places.forEach((p) => { const [x, y, z] = turn(...p.v); if (z > 0.1) { g.beginPath(); g.arc(cx + x * R, cy - y * R, 2.4, 0, 7); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill(); } }); });
    g.restore();
    const taken: number[][] = [];
    const at = trips[now].places.map((p) => { const [x, y, z] = turn(...p.v); return { p, X: cx + x * R, Y: cy - y * R, z }; }).filter((q) => q.z > 0.1 && (!round || Math.hypot(q.X - cx, q.Y - cy) < L - 6));
    at.forEach((q) => taken.push([q.X - 7, q.Y - 7, q.X + 7, q.Y + 7]));
    g.font = `600 ${W < 520 ? 12 : 14}px ${getComputedStyle(box).fontFamily}`; g.textBaseline = "middle";
    at.forEach(({ p, X, Y }, i) => {
      const beat = full ? ((t / 2200 + i * 0.23) % 1) : 0.35;
      g.beginPath(); g.arc(X, Y, 5 + beat * 15, 0, 7); g.strokeStyle = `rgba(255,214,120,${(1 - beat) * 0.75 * shown})`; g.lineWidth = 1.5; g.stroke();
      g.beginPath(); g.arc(X, Y, 4.5, 0, 7); g.fillStyle = "#ffd678"; g.fill();
      const w = g.measureText(p.name).width;
      const spots = [[X + 13, Y], [X - 13 - w, Y], [X - w / 2, Y - 20], [X - w / 2, Y + 20], [X + 10, Y - 17], [X + 10, Y + 17], [X - 10 - w, Y - 17], [X - 10 - w, Y + 17]];
      const free = spots.find(([x, y]) => x > 4 && x + w < W - 4 && !taken.some((o) => x < o[2] && x + w > o[0] && y - 9 < o[3] && y + 9 > o[1]));
      if (!free) return;
      taken.push([free[0] - 3, free[1] - 9, free[0] + w + 3, free[1] + 9]);
      g.globalAlpha = shown;
      g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = "rgba(52,59,47,0.9)"; g.strokeText(p.name, free[0], free[1]);
      g.fillStyle = "#fff"; g.fillText(p.name, free[0], free[1]);
      g.globalAlpha = 1;
    });
  };

  const tick = (t: number) => {
    const dt = Math.min(64, t - last || 16); last = t;
    const go = trips[now];
    const k = 1 - Math.exp(-dt / 420);
    lat += (go.lat - lat) * k;
    lon += ((((go.lon - lon) % 360) + 540) % 360 - 180) * k;
    zoom += (go.zoom - zoom) * k;
    shown += (1 - shown) * (1 - Math.exp(-dt / 500));
    if (!held) { dragLon *= 1 - k * 0.5; dragLat *= 1 - k * 0.5; }
    /* 向きが決まったら、輪の動きだけなので、描く回数を減らす */
    const still = !held && shown > 0.99 && Math.abs(go.lat - lat) + Math.abs(go.zoom - zoom) + Math.abs(dragLon) + Math.abs(dragLat) < 0.05;
    if (!still || t - drawn > 45) { drawn = t; draw(t); }
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  const pick = (k: number) => {
    links.forEach((a, i) => a.toggleAttribute("data-on", i === k));
    if (k === now) return;
    now = k; shown = 0;
    if (!full) { ({ lat, lon, zoom } = trips[k]); shown = 1; draw(0); }
  };

  /* 画面の中ほどに来た旅を選ぶ。スマホは地球儀が上に残るので、少し下で判定する */
  const narrow = matchMedia("(max-width: 899px)").matches;
  const reading = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) pick(items.indexOf(e.target as HTMLElement)); }), { rootMargin: narrow ? "-62% 0px -37% 0px" : "-50% 0px -49% 0px" });
  items.forEach((el) => reading.observe(el));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (full && visible && !raf) { last = 0; raf = requestAnimationFrame(tick); } }).observe(box);
  new ResizeObserver(size).observe(canvas);
  links[0]?.setAttribute("data-on", "");
  if (!full) { ({ lat, lon, zoom } = trips[0]); shown = 1; }

  /* つかんで回す。離すと、ゆっくり元の向きへ戻る */
  canvas.addEventListener("pointerdown", (e) => { if (!full) return; held = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (!held) return; const f = 55 / (Math.min(W, H) * 0.45 * zoom); dragLon -= (e.clientX - px) * f; dragLat += (e.clientY - py) * f; px = e.clientX; py = e.clientY; });
  for (const n of ["pointerup", "pointercancel"]) canvas.addEventListener(n, () => { held = false; });
}

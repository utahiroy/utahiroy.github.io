/**
 * public/photos/ の写真から、表示の大きさに合わせた小さい写真と、大きさの一覧を作る。
 * 使い方：node scripts/photo-variants.mjs
 *   *-w800.jpg   長辺800px。写真ページと区切りの写真で、画面が狭いときに使う
 *   *-wall.jpg   800×1092px。トップページの写真の壁
 *   *-w2200.jpg  画面いっぱいに出す写真だけ。元の写真から別に書き出す（ここでは作らない）
 *   *-thumb.jpg  480×336px。写真ページの先頭の帯
 */
import fs from "node:fs";
import sharp from "sharp";

const dir = "public/photos/";
const data = fs.readFileSync("src/data/photography.ts", "utf8");
const home = fs.readFileSync("src/data/home.ts", "utf8");
const names = (text) => [...text.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
const between = (text, from, to) => text.slice(text.indexOf(from), to ? text.indexOf(to, text.indexOf(from)) : undefined);
const wall = names(between(home, "export const wall", "export const homeHobbies"));
const thumbs = new Set(names(between(data, "export const strips")));
/** 切り抜きの中心を動かす写真（横の位置を0〜1で指定する） */
const focus = { "bukhara-carpets": 0.68, "seven-lakes-emerald": 0.2, "snowy-creek": 0.55, aurora: 0.4 };

const base = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg") && !/-(w800|w2200|wall|thumb)\.jpg$/.test(f)).map((f) => f.slice(0, -4)).sort();
const keep = new Set();
const sizes = {};
const save = async (img, name) => { keep.add(name); await img.jpeg({ quality: 80, mozjpeg: true }).toFile(dir + name); };
const crop = async (id, w, h) => {
  const { width, height } = await sharp(`${dir}${id}.jpg`).metadata();
  const cw = Math.min(width, Math.round((height * w) / h));
  const ch = Math.min(height, Math.round((width * h) / w));
  const left = Math.round((width - cw) * (focus[id] ?? 0.5));
  return sharp(`${dir}${id}.jpg`).extract({ left, top: Math.round((height - ch) / 2), width: cw, height: ch }).resize(w, h);
};
for (const id of base) {
  const m = await sharp(`${dir}${id}.jpg`).metadata();
  if (m.exif || m.iptc || m.xmp) throw new Error(`${id}.jpg に撮影情報が残っています`);
  sizes[id] = [m.width, m.height];
}
const jobs = [
  ...base.map((id) => async () => save(sharp(`${dir}${id}.jpg`).resize(800, 800, { fit: "inside" }), `${id}-w800.jpg`)),
  ...wall.map((id) => async () => save(await crop(id, 800, 1092), `${id}-wall.jpg`)),
  ...[...thumbs].map((id) => async () => save(await crop(id, 480, 336), `${id}-thumb.jpg`)),
];
await Promise.all([0, 1, 2, 3].map(async () => { let j; while ((j = jobs.shift())) await j(); }));
fs.writeFileSync("src/data/photo-sizes.json", JSON.stringify(sizes, null, 1) + "\n");
const stale = fs.readdirSync(dir).filter((f) => /-(w800|wall|thumb)\.jpg$/.test(f) && !keep.has(f));
console.log(`元の写真${base.length}枚、作った写真${keep.size}枚`, stale.length ? `もう使っていない写真：${stale.join(" ")}` : "");

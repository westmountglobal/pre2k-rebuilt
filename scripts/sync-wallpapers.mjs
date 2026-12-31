#!/usr/bin/env node
/**
 * Copies finished wallpaper files from the production folders into public/.
 *
 * Sources (outside the repo):
 *   /workspace/pre2k-rebuilt/wallpapers/<pack>/          pilot packs
 *   /workspace/pre2k-rebuilt/batch1/<pack>/wallpapers/   batch 1 packs
 * Override the roots with PRE2K_WALLPAPER_SOURCES (colon-separated).
 *
 * Only spec image files are copied (manifest.json in public/ is left as is;
 * the site also picks up angle files that are simply present on disk), and only into pack folders
 * that already exist under public/wallpapers/, so a car that is not published
 * yet is never added by this script. Existing files are replaced only when the
 * source differs. Nothing is deleted.
 *
 * Album stills: for batch folders, stills/spec_0N_<name>[_side|_rear]_4x5.(png|jpg)
 * are converted to public/wallpapers/<pack>/spec0N_<front|side|rear>_4x5.jpg
 * (1080x1350, JPEG q90) plus spec0N_<angle>_thumb_720.jpg (720x900, q82) when the
 * still is newer than the published copy. A replaced still therefore shows up on
 * the next build.
 */
import { copyFile, mkdir, readdir, stat, utimes } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_PACKS = path.join(ROOT, "public", "wallpapers");
const sources = (
  process.env.PRE2K_WALLPAPER_SOURCES ??
  "/workspace/pre2k-rebuilt/wallpapers:/workspace/pre2k-rebuilt/batch1"
).split(":").filter(Boolean);

const KEEP = /^(spec\d{2}(_(front|side|rear))?_[a-z0-9_]+\.(png|jpe?g|webp))$/i;
const STILL = /^spec_0(\d)_[a-z0-9_]+?(_side|_rear)?_4x5\.(png|jpe?g)$/i;

async function same(a, b) {
  try {
    const [sa, sb] = await Promise.all([stat(a), stat(b)]);
    return sa.size === sb.size && Math.abs(sa.mtimeMs - sb.mtimeMs) < 1000;
  } catch {
    return false;
  }
}

async function syncFolder(from, pack) {
  const to = path.join(PUBLIC_PACKS, pack);
  if (!existsSync(to)) return;
  await mkdir(to, { recursive: true });
  for (const name of await readdir(from)) {
    if (!KEEP.test(name)) continue;
    const src = path.join(from, name);
    if (!(await stat(src)).isFile()) continue;
    const dst = path.join(to, name);
    if (await same(src, dst)) continue;
    await copyFile(src, dst);
    console.log("synced", path.join(pack, name));
  }
}

async function syncStills(stillsDir, pack) {
  const to = path.join(PUBLIC_PACKS, pack);
  if (!existsSync(to) || !existsSync(stillsDir)) return;
  for (const name of await readdir(stillsDir)) {
    const m = name.match(STILL);
    if (!m) continue;
    const src = path.join(stillsDir, name);
    const st = await stat(src);
    if (!st.isFile()) continue;
    const angle = m[2] ? m[2].slice(1) : "front";
    const album = path.join(to, "spec0" + m[1] + "_" + angle + "_4x5.jpg");
    const thumb = path.join(to, "spec0" + m[1] + "_" + angle + "_thumb_720.jpg");
    let fresh = false;
    for (const dst of [album, thumb]) {
      if (!existsSync(dst) || (await stat(dst)).mtimeMs < st.mtimeMs) fresh = true;
    }
    if (!fresh) continue;
    const base = sharp(src).flatten({ background: "#0b0c0e" });
    await base.clone().jpeg({ quality: 90, progressive: true, mozjpeg: true }).toFile(album);
    await base
      .clone()
      .resize(720, 900, { fit: "inside", kernel: "lanczos3" })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(thumb);
    const t = st.mtimeMs / 1000 + 1;
    await utimes(album, t, t);
    await utimes(thumb, t, t);
    console.log("album", path.join(pack, path.basename(album)), "<-", name);
  }
}

for (const root of sources) {
  if (!existsSync(root)) continue;
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    const dir = path.join(root, entry.name);
    await syncFolder(dir, entry.name);
    const nested = path.join(dir, "wallpapers");
    if (existsSync(nested)) await syncFolder(nested, entry.name);
    await syncStills(path.join(dir, "stills"), entry.name);
  }
}

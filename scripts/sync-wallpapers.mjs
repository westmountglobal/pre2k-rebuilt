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
 /
 */
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_PACKS = path.join(ROOT, "public", "wallpapers");
const sources = (
  process.env.PRE2K_WALLPAPER_SOURCES ??
  "/workspace/pre2k-rebuilt/wallpapers:/workspace/pre2k-rebuilt/batch1"
).split(":").filter(Boolean);

const KEEP = /^(spec\d{2}(_(front|side|rear))?_[a-z0-9_]+\.(png|jpe?g|webp))$/i;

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

for (const root of sources) {
  if (!existsSync(root)) continue;
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    const dir = path.join(root, entry.name);
    await syncFolder(dir, entry.name);
    const nested = path.join(dir, "wallpapers");
    if (existsSync(nested)) await syncFolder(nested, entry.name);
  }
}

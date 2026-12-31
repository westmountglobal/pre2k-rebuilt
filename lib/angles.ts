import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { AngleKey, CarRecord, CarSpec, WallpaperSizeKey } from "@/lib/types";

export const ANGLE_ORDER: AngleKey[] = ["front", "side", "rear"];
export const ANGLE_LABEL: Record<AngleKey, string> = {
  front: "Front",
  side: "Side",
  rear: "Rear",
};

const SIZE_FILES: { key: WallpaperSizeKey; suffix: string; exts: string[] }[] = [
  { key: "desktop", suffix: "desktop_2560x1440", exts: ["png", "jpg", "webp"] },
  { key: "mobile", suffix: "mobile_1080x1920", exts: ["png", "jpg", "webp"] },
  { key: "socialSquareOr4x5", suffix: "card_1080x1350", exts: ["jpg", "png", "webp"] },
  { key: "ogThumb", suffix: "og_1200x630", exts: ["jpg", "png", "webp"] },
];

export interface ResolvedSize {
  key: WallpaperSizeKey;
  src: string;
  filename: string;
}

export interface ResolvedAngle {
  key: AngleKey;
  label: string;
  album: string | null;
  thumb: string | null;
  sizes: ResolvedSize[];
}

export interface ResolvedSpec {
  id: string;
  label: string;
  name: string;
  finish: string;
  wheels: string;
  details: string;
  angles: ResolvedAngle[];
}

export interface AlbumPhoto {
  specId: string;
  specLabel: string;
  specName: string;
  angle: AngleKey;
  angleLabel: string;
  album: string;
  thumb: string;
}

export interface ResolvedCarMedia {
  specs: ResolvedSpec[];
  album: AlbumPhoto[];
}

const PUBLIC = path.join(process.cwd(), "public");

function publicExists(url: string | undefined | null): url is string {
  if (!url || !url.startsWith("/") || url.includes("..")) return false;
  return existsSync(path.join(PUBLIC, url));
}

function packFolder(spec: CarSpec): string | null {
  const candidates = [
    spec.sizes?.desktop,
    spec.sizes?.socialSquareOr4x5,
    spec.angles?.front?.album,
    spec.angles?.side?.album,
    spec.angles?.rear?.album,
  ];
  for (const c of candidates) {
    const m = c?.match(/^\/wallpapers\/([^/]+)\//);
    if (m) return m[1];
  }
  return null;
}

function folderFiles(folder: string): Set<string> {
  const dir = path.join(PUBLIC, "wallpapers", folder);
  if (!existsSync(dir)) return new Set();
  return new Set(readdirSync(dir));
}

function basename(url: string): string {
  return url.split("/").pop() ?? url;
}

function resolveAngleSizes(
  spec: CarSpec,
  angle: AngleKey,
  folder: string | null,
): ResolvedSize[] {
  const entry = spec.angles?.[angle];
  const found = new Map<WallpaperSizeKey, ResolvedSize>();

  // 1. Explicit paths in cars.json.
  for (const { key } of SIZE_FILES) {
    const src = entry?.sizes?.[key];
    if (publicExists(src)) {
      found.set(key, { key, src, filename: entry?.downloads?.[key] ?? basename(src) });
    }
  }

  // 2. Front angle: the spec's existing pack.
  if (angle === "front") {
    for (const { key } of SIZE_FILES) {
      const src = spec.sizes?.[key];
      if (!found.has(key) && publicExists(src)) {
        found.set(key, { key, src, filename: spec.downloads?.[key] ?? basename(src) });
      }
    }
  }

  // 3. Prefix lookup in the pack folder (listed in manifest or present on disk).
  const specKey = spec.id.replace("-", "");
  const prefixes = entry?.wallpaperPrefix
    ? [entry.wallpaperPrefix]
    : angle === "front"
      ? [specKey, specKey + "_front"]
      : [specKey + "_" + angle];
  if (folder) {
    const onDisk = folderFiles(folder);
    for (const { key, suffix, exts } of SIZE_FILES) {
      if (found.has(key)) continue;
      for (const prefix of prefixes) for (const ext of exts) {
        const name = prefix + "_" + suffix + "." + ext;
        if (onDisk.has(name)) {
          found.set(key, { key, src: "/wallpapers/" + folder + "/" + name, filename: name });
          break;
        }
      }
    }
  }

  return SIZE_FILES.map((s) => found.get(s.key)).filter((s): s is ResolvedSize => Boolean(s));
}

export function resolveCarMedia(car: CarRecord): ResolvedCarMedia {
  const specs: ResolvedSpec[] = [];
  const album: AlbumPhoto[] = [];

  for (const spec of car.specs) {
    const folder = packFolder(spec);
    const angles: ResolvedAngle[] = [];
    for (const key of ANGLE_ORDER) {
      const entry = spec.angles?.[key];
      const hasAngleData = Boolean(spec.angles);
      let albumSrc: string | null = publicExists(entry?.album) ? (entry!.album as string) : null;
      // Specs without an angles block: use the existing 4:5 card as the front photo.
      if (
        !albumSrc &&
        key === "front" &&
        !hasAngleData &&
        publicExists(spec.sizes?.socialSquareOr4x5)
      ) {
        albumSrc = spec.sizes.socialSquareOr4x5;
      }
      const thumb = publicExists(entry?.thumb) ? (entry!.thumb as string) : albumSrc;
      const sizes = resolveAngleSizes(spec, key, folder);
      if (!albumSrc && sizes.length === 0) continue;
      angles.push({ key, label: ANGLE_LABEL[key], album: albumSrc, thumb, sizes });
      if (albumSrc) {
        album.push({
          specId: spec.id,
          specLabel: spec.label,
          specName: spec.name,
          angle: key,
          angleLabel: ANGLE_LABEL[key],
          album: albumSrc,
          thumb: thumb ?? albumSrc,
        });
      }
    }
    specs.push({
      id: spec.id,
      label: spec.label,
      name: spec.name,
      finish: spec.finish,
      wheels: spec.wheels,
      details: spec.details,
      angles,
    });
  }

  return { specs, album };
}

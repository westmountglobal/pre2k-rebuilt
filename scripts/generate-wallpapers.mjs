#!/usr/bin/env node
/**
 * Build multi-size wallpaper packs from studio source PNGs.
 * Preserves aspect ratio. Pads with obsidian (#0B0C0E) when the target
 * frame is a different shape — never stretches.
 */
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OBSIDIAN = { r: 11, g: 12, b: 14, alpha: 1 };
const ROOT = path.resolve(import.meta.dirname, "..");
const UPLOADS = "/home/ubuntu/.cursor/projects/agent/uploads";

const PACKS = [];

const SIZES = {
  desktop: { width: 2560, height: 1440, mode: "desktop-frame" },
  mobile: { width: 1080, height: 1920, mode: "cover-same-ratio" },
  socialSquareOr4x5: { width: 1080, height: 1350, mode: "portrait-crop" },
  ogThumb: { width: 1200, height: 630, mode: "og-frame" },
};

async function containOnCanvas(input, width, height) {
  const fitted = await sharp(input)
    .resize(width, height, {
      fit: "inside",
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width,
      height,
      channels: 3,
      background: OBSIDIAN,
    },
  })
    .composite([{ input: fitted, gravity: "centre" }])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}

async function scaleExactRatio(input, width, height) {
  return sharp(input)
    .resize(width, height, {
      fit: "fill",
      kernel: sharp.kernel.lanczos3,
    })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}

async function framedLandscape(input, width, height, carHeight, caption) {
  const background = await sharp(input)
    .resize(width, height, {
      fit: "cover",
      position: "centre",
      kernel: sharp.kernel.lanczos3,
    })
    .modulate({ brightness: 0.22 })
    .blur(28)
    .png()
    .toBuffer();

  const car = await sharp(input)
    .resize({
      height: carHeight,
      fit: "inside",
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer();
  const carMeta = await sharp(car).metadata();
  const carWidth = carMeta.width ?? Math.round(carHeight * 0.5625);
  const left = Math.max(0, width - carWidth - Math.round(width * 0.04));
  const top = Math.round((height - (carMeta.height ?? carHeight)) / 2);

  const titleSize = Math.round(height * 0.07);
  const subSize = Math.round(height * 0.028);
  const textX = Math.round(width * 0.06);
  const svg = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <style>
        .title { font-family: "Noto Sans Display"; font-weight: 700; fill: #f4f1ea; letter-spacing: 6px; }
        .sub { font-family: "Noto Sans Display"; font-weight: 400; fill: #a8b0ba; letter-spacing: 4px; }
      </style>
      <text class="title" x="${textX}" y="${Math.round(height * 0.46)}" font-size="${titleSize}">PRE2K REBUILT</text>
      <rect x="${textX}" y="${Math.round(height * 0.5)}" width="${Math.round(width * 0.045)}" height="4" fill="#b8292f"/>
      <text class="sub" x="${textX}" y="${Math.round(height * 0.58)}" font-size="${subSize}">${caption}</text>
    </svg>
  `);

  return sharp(background)
    .composite([
      { input: svg, left: 0, top: 0 },
      { input: car, left, top },
    ])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}

async function portraitCrop(input, width, height) {
  const meta = await sharp(input).metadata();
  const sourceWidth = meta.width ?? width;
  const sourceHeight = meta.height ?? height;
  const targetRatio = width / height;
  const sourceRatio = sourceWidth / sourceHeight;

  let extract;
  if (sourceRatio < targetRatio) {
    const cropHeight = Math.round(sourceWidth / targetRatio);
    extract = {
      left: 0,
      top: Math.max(0, Math.round((sourceHeight - cropHeight) / 2)),
      width: sourceWidth,
      height: Math.min(cropHeight, sourceHeight),
    };
  } else {
    const cropWidth = Math.round(sourceHeight * targetRatio);
    extract = {
      left: Math.max(0, Math.round((sourceWidth - cropWidth) / 2)),
      top: 0,
      width: Math.min(cropWidth, sourceWidth),
      height: sourceHeight,
    };
  }

  return sharp(input)
    .extract(extract)
    .resize(width, height, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}

async function writeSize(input, dest, spec, caption) {
  let buffer;
  if (spec.mode === "cover-same-ratio") {
    buffer = await scaleExactRatio(input, spec.width, spec.height);
  } else if (spec.mode === "desktop-frame") {
    buffer = await framedLandscape(input, spec.width, spec.height, 1320, caption);
  } else if (spec.mode === "og-frame") {
    buffer = await framedLandscape(input, spec.width, spec.height, 590, caption);
  } else if (spec.mode === "portrait-crop") {
    buffer = await portraitCrop(input, spec.width, spec.height);
  } else {
    buffer = await containOnCanvas(input, spec.width, spec.height);
  }
  await sharp(buffer).toFile(dest);
  const out = await sharp(dest).metadata();
  if (out.width !== spec.width || out.height !== spec.height) {
    throw new Error(`${dest} is ${out.width}x${out.height}, expected ${spec.width}x${spec.height}`);
  }
}

async function main() {
  for (const pack of PACKS) {
    const dir = path.join(ROOT, "public", "wallpapers", pack.slug);
    await mkdir(dir, { recursive: true });

    for (const spec of pack.specs) {
      const source = path.join(UPLOADS, spec.source);
      const originalDest = path.join(dir, `${spec.id}-original.png`);
      await copyFile(source, originalDest);

      for (const [key, size] of Object.entries(SIZES)) {
        const suffix =
          key === "socialSquareOr4x5" ? "4x5" : key === "ogThumb" ? "og" : key;
        const dest = path.join(dir, `${spec.id}-${suffix}.png`);
        await writeSize(source, dest, size, `${pack.caption}  ·  ${spec.id.replace("-", " ").toUpperCase()}`);
        console.log(`wrote ${path.relative(ROOT, dest)}`);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

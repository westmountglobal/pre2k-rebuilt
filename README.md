# Pre2K Rebuilt

Editorial site for [pre2krebuilt.com](https://pre2krebuilt.com): pre-2000 concept drops, free multi-size wallpapers, and a market/specs table.

## Publisher workflow

Car records live in `data/cars.json`. Add or update a drop there. The pages read that file directly.

Wallpaper packs live under `public/wallpapers/<pack-slug>/`. Point each spec in `data/cars.json` at the published files. Pilot 1, Pilot 2, and Pilot 3 use Apex master packs:

- `spec01_desktop_2560x1440.png`
- `spec01_mobile_1080x1920.png`
- `spec01_card_1080x1350.jpg`
- `spec01_og_1200x630.jpg`

`sizes.original` is optional. The download buttons read those paths directly, so a new pack does not need a site-code change.

Market ranges live on each car in `data/cars.json` as `driver`, `good`, and `concours` objects with `min` and `max` USD figures, plus `marketNote`, `sources`, `caveats`, and `comps`. The December 2026 desk figures are also stored in `data/market-valuations.json`. The site shows **2026 Valuation Pending** only while `valuationStatus` is `pending`.

## Ads

Set `NEXT_PUBLIC_ADSENSE_CLIENT` to show AdSense slots. Leave it empty and the slots stay collapsed. Update `public/ads.txt` with the publisher ID before going live with ads.

## Develop

```bash
npm install
npm run dev
```

## Multi-angle albums and wallpapers

Each spec in `data/cars.json` can carry an optional `angles` object with `front`, `side`, and `rear` entries:

```json
"angles": {
  "front": { "album": "/wallpapers/<pack>/spec01_front_4x5.jpg", "thumb": "/wallpapers/<pack>/spec01_front_thumb_720.jpg" },
  "side":  { "album": "/wallpapers/<pack>/spec01_side_4x5.jpg",  "thumb": "/wallpapers/<pack>/spec01_side_thumb_720.jpg", "wallpaperPrefix": "spec01_side" },
  "rear":  { "album": "/wallpapers/<pack>/spec01_rear_4x5.jpg",  "thumb": "/wallpapers/<pack>/spec01_rear_thumb_720.jpg", "wallpaperPrefix": "spec01_rear" }
}
```

- `album` is the 1080x1350 still shown in the car page album and lightbox. `thumb` is an optional smaller (720x900) copy for the grid.
- Wallpaper files for an angle are found by file name in `public/wallpapers/<pack>/`: `<prefix>_desktop_2560x1440`, `<prefix>_mobile_1080x1920`, `<prefix>_card_1080x1350`, `<prefix>_og_1200x630` (png, jpg, or webp). Side and rear default to `specNN_side` and `specNN_rear`; front defaults to `specNN` and then `specNN_front`. An angle can also list explicit `sizes` and `downloads` paths.
- Anything missing is hidden: a missing angle drops its tab or photo, a missing size drops its button. A file that fails to load in the browser is hidden too.
- `npm run build` first runs `scripts/sync-wallpapers.mjs`, which copies new `specNN...` image files from `/workspace/pre2k-rebuilt/wallpapers/<pack>/` and `/workspace/pre2k-rebuilt/batch1/<pack>/wallpapers/` into pack folders that already exist under `public/wallpapers/`. It never creates a new pack folder, so unpublished cars stay unpublished.

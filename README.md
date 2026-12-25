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

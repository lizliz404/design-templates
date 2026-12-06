> Living remake: `lizliz404/niche-tasks` `002-visual-remake-lab/remake/quack-tropical/`.

# Tropical island pixel diorama

Browser remake for Liz’s visual-remake-lab. Full-imitation vignette: lighthouse, pier, coral bay, world-edge foam cut, pixel/dither post.

**Not** Quack / playquack.xyz. Neutral branding only. Procedural geometry; no proprietary assets.

## Run locally

```bash
cd templates/visual-remake-lab/remake/quack-tropical
python3 -m http.server 8877 --bind 127.0.0.1
# open http://127.0.0.1:8877/
# still frame / reduced motion: http://127.0.0.1:8877/?still=1
```

Needs network once for Three.js `0.170` from jsDelivr (import map in `index.html`).

`prefers-reduced-motion: reduce` or `?still=1` stops water animation and camera drift.

## Compare

Keyframe stills (source of truth for composition): `../../assets/quack-tropical/` (`t0_5`, `t6`, `t9`, `t15`).  
Box video backup (not in git): `/workspace/media-backup/four-posts-2026-12-07/`.

Plan / wheel SELECT: `../../wheels-and-remake-plan-2026-12-07.md`.

## Stack

- Three.js
- Vendored MIT [noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine) pixel pipeline under `engine/` (+ `VENDOR-NOXE-LICENSE`)
- Dither / water ideas from MIT [dither-pond](https://github.com/chasebuilds/dither-pond) (`VENDOR-DITHER-POND-LICENSE`)
- Scene: `scenes/tropical.js` (procedural; borrows Cove kit helpers pattern from noxe)

Do not import Quack assets. Do not put Quack trademark on the page.

## Quality note

Iterate with headless screenshots against the keyframes before promoting a copy to `lizliz.xyz/public/share/`. This lab copy may trail a publishable 9/10 — see Steel report for per-element scores.

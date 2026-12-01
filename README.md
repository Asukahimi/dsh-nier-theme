# dsh-nier-theme

A DeepSeek Harness Desktop theme built around **Nier** from Cygames' *Granblue Fantasy*.

This repository ships **code only** — no artwork, no build output. See [Artwork](#artwork).

## Character notice

This is **Nier (尼娅) from *Granblue Fantasy*** — the dark-element character with the black veil, roses, blue-gem crown and death motif.

It is **not** Nier from *NieR:Automata* (PlatinumGames / Square Enix). The Chinese names collide, but they are different franchises, different characters and different designs.

## What it does

- 70 alias-token palette, light and dark variants
- Full-window wallpaper with corner falloff
- Chibi stickers on the New Session button, the hero welcome area, the attach-file entry and the feedback buttons
- Animated mascot: a book-reading loop anchored to the left of the composer's plus button, shown only while the active session is running
- Settings card under General: palette mode, wallpaper toggle, sticker toggle, swatches, sticker gallery
- Locales: zh, en, ja, de, es, fr, pt, ru

## Requirements

- DeepSeek Harness Desktop 0.2.x
- Node.js 24 or newer for building

## Install

1. Copy this folder to `<DSH_HOME>/profiles/desktop/node_modules/dsh-nier-theme`
2. In `<DSH_HOME>/profiles/desktop/package.json`:
   - add `"dsh-nier-theme": "link:<path>"` to `dependencies`
   - add `"dsh-nier-theme"` to `dsh.profile.bundles`
3. Back up that package.json first, then restart DSH.

## Build and verify

```sh
node scripts/build.mjs    # -> lib/client.js
node scripts/smoke.mjs    # shape test: tokens, effects, slots, locale, controller
```

`smoke.mjs` proves the wiring is correct; it does not prove the theme looks good.

## Uninstall

Remove the folder link from `node_modules`, delete the two entries from `package.json`, restart DSH.

## Artwork

This repository does **not** ship any artwork, and `lib/` (build output) is excluded: the build inlines assets into `lib/client.js`, so committing it would be equivalent to committing the images themselves.

Prepare your own files:

| File | Size | Notes |
|---|---|---|
| `assets/wallpaper.webp` | 1920×1080 | full-window wallpaper |
| `assets/mascot.webp` | 256×256 or larger | animated WebP, transparent, loop |
| `assets/sticker-0.webp` … `sticker-3.webp` | 384×384 | static WebP, transparent |
| `assets/sticker-4.webp` | 300×300 | optional; gallery only |

Wallpaper and stickers used during development are official *Granblue Fantasy* material and are for **local personal use only**. Replace every asset with licensed artwork before publishing or redistributing.

The mascot animation was produced with an image model and converted to animated WebP locally; it carries no third-party watermark.

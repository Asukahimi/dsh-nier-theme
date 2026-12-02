# dsh-nier-theme

A DeepSeek Harness Desktop theme built around **Nier** from Cygames' *Granblue Fantasy*.

## Character notice

This is **Nier (尼娅) from *Granblue Fantasy*** — the dark-element character with the black veil, roses, blue-gem crown and death motif.

It is **not** Nier from *NieR:Automata* (PlatinumGames / Square Enix). The Chinese names collide, but they are different franchises, different characters and different designs.

## What it does

- 119 alias tokens covered, light and dark variants
- Full-window wallpaper with corner falloff and a subtle pointer parallax
- Low-density particle layer sampled from the wallpaper (canvas, decorative only)
- Sidebar brand replaced: avatar mark + NIER wordmark
- Chibi stickers on the New Session button, the hero welcome area, the attach-file entry and the feedback buttons
- Animated mascot: a book-reading loop anchored to the left of the composer's plus button, shown only while the active session is running
- Optional completion sound: a short chime when a session finishes, previewed the moment you enable it
- Startup curtain: the wallpaper splits open and the NIER wordmark floats away
- Settings card under General: palette mode, wallpaper / sticker / sound toggles, swatches, sticker gallery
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

| File | Size | Notes |
|---|---|---|
| `assets/wallpaper.webp` | 1920×1080 | full-window wallpaper |
| `assets/mascot.webp` | 313×313 | animated WebP, transparent, loop |
| `assets/sticker-0.webp` … `sticker-3.webp` | 384×384 | static WebP, transparent |
| `assets/sticker-4.webp` | 300×300 | optional; gallery only |
| `assets/complete.wav` | short chime | optional completion sound |

Stickers and the mascot are original artwork. The wallpaper is from *Granblue Fantasy Versus: Rising*.

`lib/` is not committed: the build inlines assets into `lib/client.js`.

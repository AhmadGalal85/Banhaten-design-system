# Popover in motion

[Send later](http://127.0.0.1:5174/#popovers) and [Storage](http://127.0.0.1:5174/#popovers/storage) are two silent 20-second loops at 1920 × 1440, 60 fps. Run `npm run showcase:dev` and switch between them in the player. Both start paused when the browser requests reduced motion.

[The morphing tooltip reference](https://x.com/keviduk/status/2127773371941478877) inspired the framing and motion. Banhaten uses Popover for surfaces with actions, toggles and charts. These studies use the library’s Popover styles, title, controls, portraits and nature photos. The calendar, clock and meter are drawn for the films. The dates, file sizes and usage history are illustrative.

## Edit

The pose lists in `schedule.tsx` and `storage.tsx` set the start time, state, caption, dimensions, zoom and transition length. `motion.tsx` moves a single panel and tip throughout each loop. A layer with coordinates in two adjacent states travels between them. Layers specific to one state enter or leave with a short blur.

The small clock and the dial in Send later share the same hands. In Storage, `meter.tsx` positions 100 strokes along a circle, a strip, a half circle and a graph. The same time function drives the cursor, the highlighted tick and the value in the panel.

## Render

Use the playground dependencies, Playwright Chromium or Edge on Windows, and FFmpeg with libx264. Run from the repository root.

```sh
npm --prefix playground run prepare:registry-runtime
node playground/scripts/render-popover.mjs schedule
node playground/scripts/render-popover.mjs storage
```

Append `stills` for the standard preview frames, or `stills 4.1 7.45 11.6` for specific times. After a full render, use `frames 4 10` to revise a section, followed by `encode` to assemble the MP4.

| Export | Showcase asset under `playground/showcase/public/showcase/` |
| --- | --- |
| `output/popover-schedule/Banhaten-Send-Later.mp4` | `popovers.mp4` |
| `output/popover-storage/Banhaten-Storage.mp4` | `popover-storage.mp4` |

The gallery poster pairs frame 0754 of Send later with frame 0316 of Storage. The Storage player poster uses that same gauge frame.

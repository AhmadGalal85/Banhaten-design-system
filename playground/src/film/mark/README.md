# Banhaten · Mark studio

Run from the repository root with Node 24, playground dependencies, Playwright Chromium and FFmpeg with libx264 installed.

```sh
npm --prefix playground run prepare:registry-runtime
node playground/scripts/mark-reel.mjs
```

Open [Mark studio](http://127.0.0.1:5197/scripts/mark.html). Click a thumbnail to edit its text, theme and hold. The panel arrows move a design earlier or later. Click Included to skip it. Sequence edits are saved in this browser. Reset restores the original cut.

Use the player arrows to step through designs. Play starts at the selection and the first transport button returns to the start. The sound switch applies to both playback and MP4 export. Loop affects preview only. The timing menu replaces individual holds with the seven-second ramp or a steady rate.

Choose Landscape (1920 × 1080), Vertical (1080 × 1920) or Square (1080 × 1080) beside Sequence. **Export MP4** downloads one pass through the included designs at 30 fps. **Save still as PNG** downloads the current design. Both use the selected format and the local server. Keep it running while editing.

To rebuild the landscape film and 22 stills in `output/mark/`, run `node playground/scripts/mark-reel.mjs --render`. For the other two formats run `node playground/scripts/mark-reel.mjs --render vertical square`. This uses the source defaults in `cut.ts`. Browser edits can be exported from the editor.

The editor and renderer share the stage dimensions in `formats.ts`. The 42-unit mark stays on a separate centered layer. For components with a moving layout, place a single `Slot` inside an `Align` group in `designs.tsx`. The group moves to put its slot under the mark. The soundtrack in `sound.ts` uses the same integer hold lengths as the film.

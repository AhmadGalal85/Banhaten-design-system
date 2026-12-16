# Ping · رنّة

A 40-second Banhaten promo. A click on an invitation takes us from the bell to a concert ticket. Its artwork becomes the album cover on a music player, and the record's grooves echo the first pulse. The last eight windows form the eight shapes in Banhaten’s mark.

## Deliverables

Open `output/ping/presentation/Banhaten-Ping.html` in a desktop browser to play the film and jump between 12 shots. Switch the notes between English and Arabic in the header. Video, fonts, thumbnails and poster are embedded. The Figma links in the footer require a connection and file access.

The same folder contains a standalone 1920 × 1080 H.264 MP4 at 30 fps with 48 kHz stereo AAC, plus the PNG cover. The film has an original instrumental score and no voice-over.

## Rebuild

Run from the repository root with the playground dependencies installed, FFmpeg on PATH, Python with NumPy and SciPy, and Playwright Chromium or Microsoft Edge.

```sh
npm --prefix playground run prepare:registry-runtime
python playground/scripts/ping-score.py
node playground/scripts/render-ping.mjs
node playground/scripts/package-ping.mjs
```

The renderer starts and closes its own local Vite server. It keeps a separate persistent browser profile under `playground/output`. The Windows Autofill exclusions are merged into Playwright’s default disabled features. Intermediate frames and audio stay in the ignored `output/ping` folder.

- To preview individual times, run `node playground/scripts/render-ping.mjs stills 3.2 7.8 15.2 25.4`.
- For an edit between 19 and 26 seconds, run `node playground/scripts/render-ping.mjs frames 19 26`. The upper bound is exclusive. Run `node playground/scripts/render-ping.mjs encode` with all 1,200 frames present, then package again.
- To inspect the offline player in both languages, run `node playground/scripts/render-ping.mjs review` after packaging.

## Edit map

| Time | Source | Motion |
| --- | --- | --- |
| 0–12.28 s | `invite.tsx` | Bell, invitation, measurement guides, language change, seat selection and confirmation |
| 12.28–19 s | `pass.tsx` | Bilingual ticket and elevation levels 01–07 over white, coral and flowers |
| 19–26.29 s | `record.tsx` | Ticket to player, ten brand themes, light and dark modes, vinyl and poster |
| 26.29–40 s | `finale.tsx` | Bilingual widget wall, four mobile layouts, nine desktops and the Banhaten mark |

`stage.tsx` handles frame seeking. `motion.tsx` supplies the cursor, brand mark, sonar and timing helpers. `shots.json` holds English and Arabic captions and the preview frame for each chapter. Adjust the matching sound cues in `playground/scripts/ping-score.py` if changing the edit.

## Design references

The animated invitation, seat picker, shortened bilingual ticket, music player and illustrative route map were composed for the film. The buttons, segmented controls, toggle, badges, icons, portraits, brand themes and shadows come from Banhaten. The montage uses the playground’s landing widgets and product examples. Some product examples are English only.

- [Event invitation](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7148-7873) and [expanded RSVP](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=8041-5363)
- [Nile Jazz Night](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7819-145018) and `src/app/examples/screens/elements/concert-ticket-card.tsx` in the playground
- [Now playing](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7148-8729) and [widget library](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7148-2524)

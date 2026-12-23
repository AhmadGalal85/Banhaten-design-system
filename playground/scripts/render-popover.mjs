// node playground/scripts/render-popover.mjs schedule|storage [stills ...seconds | frames [from] [to] | encode]
import { renderReel } from "./render-reel.mjs"
const [, , study, ...argv] = process.argv
if (study !== "schedule" && study !== "storage") throw Error("Choose schedule or storage")
const schedule = study === "schedule"
await renderReel({
  id: "popover-" + study,
  title: schedule ? "Send-Later" : "Storage",
  entry: "/scripts/popovers.html?study=" + study,
  viewport: { width: 1920, height: 1440 },
  argv,
  seconds: 20,
  silent: true,
  seek: "seekPopover",
  previews: schedule
    ? [0, 1.45, 2.84, 4.15, 5.33, 6.25, 7.64, 8.8, 9.6, 10.7, 12.14, 13.4, 14.62, 15.9, 16.6, 17.6, 19.65]
    : [0, 1.65, 3.18, 4.5, 5.25, 6.7, 7.63, 8.65, 9.8, 10.7, 11.83, 12.68, 13.8, 14.94, 16.15, 17.45, 18.45, 19.7],
})

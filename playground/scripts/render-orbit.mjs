// node playground/scripts/render-orbit.mjs [stills ...seconds | frames [from] [to] | encode]
import { renderReel } from "./render-reel.mjs"

await renderReel({
  id: "orbit",
  title: "Orbit",
  seconds: 30,
  seek: "seekOrbit",
  confettiAt: 26,
  previews: [
    0.38, 1.06, 1.61, 2.23, 3.05, 3.82, 4.38, 4.84, 5.54, 6.19, 6.95, 7.86, 8.1, 9.4, 10.2, 11.19, 11.93, 13.27, 14.75,
    15.78, 16.16, 16.91, 17.95, 18.88, 19.62, 20.43, 21.36, 21.9, 22.82, 24.84, 25.93, 26.56, 27.25, 29.2,
  ],
})

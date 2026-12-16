import { useId } from "react"
import { Notifications } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
import { Pause, Repeat, Shuffle, SkipNext, SkipPrevious } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Favorite } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
import { Button } from "@/components/ui/button"
import { Scene } from "../../craft/kit"
import { lookBrands } from "../../landing/home-look"
import { brand, center, cobalt, cover, ease, fill, lime, Logo, mix, mono, muted, night, out, photo, Placed, pos, raised, row, Sonar, surface, unit } from "./motion"
import { PassFace, passHeight, passScale, passWidth, passY } from "./pass"

const order = ["purple", "pink", "orange", "brown", "yellow", "olive", "green", "teal", "gray", "blue"]
const themes = order.map(key => lookBrands.find(b => b.id === key)!)
const fg = "var(--bh-content-on-brand)"

/** The playback label, equalizer and vinyl all sample the same frame clock. */
function Vinyl({ t }: { t: number }) {
  const groove = useId()
  return <div style={{ position: "relative", width: 773, height: 773, borderRadius: "50%", background: "#0d0d11",
    boxShadow: "0 23px 38px -24px #050d2a80,0 3px 8px #0707273b, inset 0 0 0 3px #30313a, inset 0 0 0 9px #101017",
  }}>
    <div style={{ ...fill, inset: 12, borderRadius: "50%", background: "repeating-radial-gradient(circle, #68677647 0 1px, transparent 1.5px 5px), repeating-radial-gradient(circle,transparent 0 47px,#090910 48px 52px)" }}/>
    <div style={{ ...fill, inset: 4, borderRadius: "50%", background: `conic-gradient(from ${10 + 5 * Math.sin(t)}deg,transparent,#8d8fb144 14deg,#b9bbc735 32deg,transparent 55deg,#14131d56 120deg,#bdbdea23 177deg,#c5c5ef36 214deg,transparent 240deg,transparent)` }}/>
    <Placed x={386.5} y={386.5} angle={(t - 20) * 56}>
      <div style={{ position: "relative", width: 284, height: 284, borderRadius: "50%", color: fg, background: brand, outline: "10px solid #08090dac" }}>
        <svg width="284" height="284" style={{ ...fill }} viewBox="-142 -142 284 284">
          <defs><path id={groove} d="M0,112 a112,112 0 1 1 0,-224 a112,112 0 1 1 0,224"/></defs>
          <text fill="currentColor" fontSize={15} letterSpacing={3.1} fontWeight={600}>
            <textPath href={`#${groove}`} textLength="700"> NILE NIGHTS • BANHATEN • STEREO • NILE NIGHTS • BANHATEN • STEREO • </textPath>
          </text>
          <circle fill="none" r={98} stroke="currentColor" opacity=".5" />
          <circle fill="#111" stroke="#fff5" strokeWidth="4" r={10}/>
        </svg>
        <Placed x={142} y={82}><Logo size={69} disc="transparent" petals={fg} /></Placed>
        <Placed x={142} y={202}><div style={{ fontSize: 20, fontFamily: mono }}>33 ⅓</div></Placed>
      </div>
    </Placed>
  </div>
}

function Waveform({ t }: { t: number }) {
  const progress = (3 + t - 19) / 14
  return <div style={{ ...pos(24, 114, 328, 62), ...row, justifyContent: "space-between" }}>
    {Array.from({ length: 65 }, (_, i) => {
      const a = .5 + .5 * Math.sin(1.35 * i + 5 * t)
      const envelope = .66 + .34 * Math.cos(.42 * i + t)
      const boost = Math.exp(-Math.abs(progress - i / 64) * 19)
      const height = 5 + envelope * (10 + 27 * a + 22 * boost)
      return <div key={i} style={{
        width: 3.1, height, background: i / 64 <= progress ? brand : "var(--bh-bg-neutral-medium)", borderRadius: 4,
      }}/>
    })}
  </div>
}

export const playerWidth = 376
export const playerHeight = 268
export const playerZ = 2.67
export const playerX = 685
export const playerY = 541

export function MusicPlayer({ t, transform = 1 }: { t: number; transform?: number }) {
  const k = transform
  const w = mix(passWidth, playerWidth, k)
  const h = mix(passHeight, playerHeight, k)
  const reveal = out(t, 19.31, .48)
  const beat = 1 + .052 * Math.exp(-10 * ((t + .5) % .5))
  const seconds = Math.floor(3 + t - 19)
  return <div style={{ position: "relative", width: w, height: h, borderRadius: 16, ...raised(7), overflow: "hidden", background: surface }}>
    <img src={cover} alt="" style={{ ...pos(24 * k, 24 * k, mix(passWidth, 72, k), mix(105, 72, k)), borderRadius: 12 * k,
      objectFit: "cover", objectPosition: "center 55%" }}/>
    {k < 1 && <div style={{ ...fill, opacity: 1 - ease(t, 19.04, .31) }}><PassFace showCover={false} /></div>}
    <div style={{ ...fill, opacity: reveal, transform: `translateY(${20 * (1 - reveal)}px)` }}>
      <div style={{ ...pos(112, 32) }}>
        <div className="bh-text-heading-sm-semibold">Nile Nights</div>
        <div className="bh-text-body-sm-regular" style={{ color: muted }}>Atrib Band · Live in Banha</div>
      </div>
      <div style={{ ...pos(316, 42) }}>
        <Button size="icon-md" variant="ghost" aria-label="Saved" style={{ color: brand }}><Favorite /></Button>
      </div>
      <Waveform t={t}/>
      <div style={{ ...pos(24, 180, 328), ...row, fontSize: 11, fontWeight: 500, fontFamily: mono, justifyContent: "space-between", color: muted }}>
        <span>0:{String(seconds).padStart(2, "0")}</span><span>0:14</span>
      </div>
      <div style={{ ...pos(22, 196, 332), ...row, justifyContent: "space-between" }}>
        <Button variant="ghost" size="icon-md" aria-label="Shuffle" style={{ color: muted }}><Shuffle /></Button>
        <div style={{ ...row, gap: 14 }}>
          <Button variant="ghost" size="icon-lg" aria-label="Previous"><SkipPrevious /></Button>
          <Button size="icon-xl" shape="pill" aria-label="Pause" style={{ transform: `scale(${beat})` }}><Pause /></Button>
          <Button variant="ghost" size="icon-lg" aria-label="Next"><SkipNext /></Button>
        </div>
        <Button variant="ghost" size="icon-md" aria-label="Repeat" style={{ color: brand }}><Repeat /></Button>
      </div>
    </div>
  </div>
}

function Palette({ t, index, dark }: { t: number; index: number; dark: boolean }) {
  const start = out(t, 19.34, .63)
  return <div style={{ ...fill, opacity: start, transform: `translateY(${-60 * (1 - start)}px)`, color: dark ? "white" : night }}>
    <div style={{ ...pos(165, 57, 1590, 96), ...row, justifyContent: "space-between" }}>
      <div style={{ fontSize: 79, fontWeight: 600, letterSpacing: "-.065em" }}>10 themes</div>
      <div lang="ar" dir="rtl" style={{ fontSize: 78, fontWeight: 600 }}>١٠ سمات</div>
    </div>
    <Placed x={playerX} y={981}>
      <div style={{ ...center, gap: 23 }}>
        {themes.map(({ id, swatch }, i) => {
          const enter = out(t, 19.41 + i * .034, .37)
          return <span key={id} style={{ display: "block", width: 48, height: 48, background: swatch, borderRadius: "50%",
            outline: index === i ? `4px solid ${dark ? "white" : night}` : "none", outlineOffset: 7,
            transform: `scale(${enter * (index === i ? 1 : .84)})`,
          }} />
        })}
      </div>
    </Placed>
  </div>
}

export function Record({ t, retreat = 0 }: { t: number; retreat?: number }) {
  const k = ease(t, 19, .82)
  const disc = ease(t, 19.39, .94)
  const index = Math.min(9, Math.max(0, Math.floor((t - 19.99) * 2)))
  const wave = ease(t, 19.99 + .5 * index, .39)
  const color = themes[index].swatch
  const previous = themes[Math.max(0, index - 1)].swatch
  const dark = ease(t, 25.12, .7)
  return <div style={{ ...fill, background: "#fafaff" }}>
    <div style={{ ...fill, background: previous, opacity: .115 }} />
    {index > 0 && <div style={{ ...fill, background: `color-mix(in srgb, ${color} 11.5%, #fafaff)`, clipPath: `circle(${1710 * wave}px at 72% 50%)` }} />}
    {k < 1 && <div style={{ ...fill, overflow: "hidden", clipPath: `inset(${k * 48}% ${k * 49}% round ${k * 144}px)` }}>
      <img src={photo} alt="" style={{ ...fill, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.016 - .012 * k})` }}/>
    </div>}
    {[false, true].map(isDark => {
      if ((isDark && !dark) || (!isDark && dark === 1)) return null
      return <div key={String(isDark)} style={isDark ? { ...fill, background: night, clipPath: `circle(${1760 * dark}px at 72% 50%)` } : fill}>
        <div style={{ ...fill, opacity: 1 - retreat }}><Palette t={t} index={index} dark={isDark} /></div>
        <Scene brand={t < 19.27 ? "blue" : themes[index].id} mode={isDark ? "dark" : "light"} style={fill}>
          <Placed x={mix(playerX, 1350, disc * (1 - retreat))} y={playerY + 10} z={.76 + .19 * disc * (1 - retreat)} style={{ opacity: unit(t, 19.43, .35) }}><Vinyl t={t}/></Placed>
          <Placed x={mix(960, playerX, k)} y={mix(passY, playerY, k)} z={mix(passScale, playerZ, k)} angle={-4 * Math.sin(Math.PI * k)}>
            <MusicPlayer t={t} transform={k} />
          </Placed>
        </Scene>
      </div>
    })}
  </div>
}

export function Poster() {
  return <div style={{ ...fill, background: cobalt, color: "white" }}>
    <div style={{ ...fill, transform: "translate(457px, -80px) scale(1.22)" }}><Sonar t={.8} alpha={.72}/></div>
    <div style={{ ...pos(118, 96), ...row, gap: 20, fontSize: 51, fontWeight: 600, letterSpacing: "-.045em" }}><Logo size={76}/>Banhaten</div>
    <div style={{ ...pos(103, 292), lineHeight: 1.12, fontWeight: 600, fontSize: 290, letterSpacing: "-.088em" }}>Ping<span style={{ color: lime }}>.</span></div>
    <div style={{ ...pos(120, 700), ...row, gap: 23, fontWeight: 500, fontSize: 43 }}>
      <span style={{ letterSpacing: "-.04em" }}>Design System</span>
      <span style={{ color: lime }}>✳</span><span dir="rtl" lang="ar">نظام التصميم</span>
    </div>
    <Scene brand="blue">
      <Placed x={1441} y={413} z={.9}><Vinyl t={20.25}/></Placed>
      <Placed x={1347} y={668} z={2.26} angle={5}><MusicPlayer t={23.82}/></Placed>
      <Placed x={1030} y={321} z={2.42} angle={-13}>
        <div style={{ ...center, width: 92, height: 92, background: "white", borderRadius: 26, ...raised(6) }}>
          <Notifications style={{ width: 52, height: 52, color: brand }}/>
          <div style={{ ...pos(59, 1, 32, 32), ...center, background: "#ee263d", color: "white", border: "3px solid white", fontWeight: 600, borderRadius: 24 }}>1</div>
        </div>
      </Placed>
    </Scene>
  </div>
}

import { Check, QrCodeTwo, Wallet } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Scene } from "../../craft/kit"
import { brand, center, cover, ease, fill, mix, mono, muted, night, out, pearl, photo, Placed, pop, pos, raised, row, surface, unit } from "./motion"

export const passWidth = 412
export const passHeight = 288
export const passScale = 2.33
export const passY = 476

function LevelMeter({ t, p }: { t: number; p: number }) {
  const show = out(t, 13.17, .61) * (1 - ease(t, 18.57, .43))
  return <Placed x={960} y={940 + 110 * (1 - show)} style={{ opacity: show }}>
    <div style={{ ...row, gap: 45, color: night, padding: "15px 40px", fontSize: 30, fontWeight: 600, borderRadius: 60, background: "#ffffffed" }}>
      <span style={{ letterSpacing: "-.035em" }}>Elevation</span>
      <div style={{ ...row, gap: 19, position: "relative" }}>
        <div style={{ ...pos(71 * p, 0, 52, 52), borderRadius: 35, background: night }} />
        {Array.from({ length: 7 }, (_, i) => <span key={i} style={{
          ...center, width: 52, height: 52, position: "relative", fontFamily: mono,
          fontWeight: 500, fontSize: 23, color: Math.round(p) === i ? "white" : muted,
        }}>0{i + 1}</span>)}
      </div>
      <span dir="rtl" lang="ar">الارتفاع</span>
    </div>
  </Placed>
}

/** Film adaptation of the Nile Jazz Night example with a shorter media crop and a bilingual title. */
export function PassFace({ showCover = true }: { showCover?: boolean }) {
  return <>
    {showCover && <img alt="" src={cover} style={{ ...pos(0, 0, passWidth, 105), objectFit: "cover", objectPosition: "center 55%" }} />}
    <div style={{ ...pos(20, 121, 372), ...row, justifyContent: "space-between" }}>
      <div className="bh-text-heading-xs-semibold">Nile Jazz Night</div>
      <div className="bh-text-heading-xs-semibold" lang="ar" dir="rtl">ليلة الجاز على النيل</div>
    </div>
    <div style={{ ...pos(20, 151, 372), ...row, justifyContent: "space-between" }}>
      <div className="bh-text-body-sm-regular" style={{ color: muted }}>Fri 12 Mar · 7:30 PM</div>
      <div className="bh-text-body-sm-regular" style={{ color: muted }} dir="rtl" lang="ar">الجمعة ١٢ مارس · ٧:٣٠ مساءً</div>
    </div>
    <div className="bh-text-body-sm-medium" style={{ ...pos(20, 186, 372), ...row, gap: 9, justifyContent: "space-between" }}>
      <span>Corniche Hall</span>
      <span style={{ flex: 1, borderTop: "1px dashed var(--bh-border-default)" }} />
      <span>Gate B · Row 4 · 2 seats</span>
    </div>
    <div style={{ ...pos(20, 228, 372), ...row, gap: 8 }}>
      <Button size="lg" variant="secondary" style={{ flex: 1 }}><Wallet data-icon="inline-start"/>Add to wallet</Button>
      <Button size="lg" style={{ flex: 1 }}><QrCodeTwo data-icon="inline-start" />Show QR code</Button>
    </div>
    <div style={{ ...pos(16, 15) }}>
      <Badge color="green" badgeStyle="solid" type="leading-icon" size="lg"><Check />Confirmed</Badge>
    </div>
  </>
}

export function Pass({ t }: { t: number }) {
  const open = ease(t, 12.33, .83)
  const show = out(t, 12.74, .46)
  const p = 6 * unit(t, 13.67, 1.51)
  const level = t < 13.3 ? Math.round(7 - 6 * open) : 1 + Math.round(p)
  const width = mix(92, passWidth, open)
  const height = mix(92, passHeight, open)
  const lift = ease(t, 13.52, 1.8)
  const y = mix(540, passY + 56, open) - 56 * lift
  const sweep = ease(t, 15.21, .76)
  const image = ease(t, 16.75, .82)
  return <div style={{ ...fill, background: pearl }}>
    <div style={{ ...fill, background: "white", opacity: open }}/>
    <div style={{ ...fill, background: "#ffac91", clipPath: `circle(${2350 * sweep}px at 95% 111%)` }} />
    {image > 0 && <div style={{ ...fill, clipPath: `circle(${2350 * image}px at 5% 109%)` }}>
      <img alt="" src={photo} style={{ ...fill, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.14 - .054 * (t - 16.7)})` }} />
    </div>}
    <LevelMeter t={t} p={p} />
    <Placed x={960} y={y} z={mix(1.89, 2.12, open) + (passScale - 2.12) * lift}>
      <Scene brand="blue" style={{
        position: "relative", width, height, ...raised(level), background: surface, borderRadius: mix(24, 16, open), overflow: "hidden",
      }}>
        {show > 0 && <div style={{ ...fill, opacity: show, transform: `translateY(${18 * (1 - show)}px)` }}><PassFace /></div>}
        {open < 1 && <Placed x={mix(width / 2, 30, open)} y={mix(height / 2, 27, open)} z={1.45 - open} style={{ opacity: 1 - ease(t, 12.86, .3) }}>
          <div style={{ ...center, width: 40, height: 40, borderRadius: 40, background: open < .13 ? brand : "#098444", color: "white" }}>
            <Check className="size-6" style={{ transform: `scale(${1 + .21 * pop(t, 12.39, .37)})` }} />
          </div>
        </Placed>}
      </Scene>
    </Placed>
  </div>
}

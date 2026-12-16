import { ArrowBack, ArrowForward, Check, Close, ConfirmationNumber, LocationOn, Schedule } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Notifications } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"
import { Scene } from "../../craft/kit"
import { portraits } from "../../lib/portraits"
import { brand, center, cobalt, cover, ease, fill, lime, Logo, mix, mono, muted, night, out, pearl, Placed, Pointer, pop, pos, press, raised, row, Sonar, surface, unit } from "./motion"

function Guides({ t, y, h }: { t: number; y: number; h: number }) {
  const k = out(t, 2.52, .48) * (1 - ease(t, 4.96, .33))
  const gap = h - y + 26
  if (!k) return null
  return <div dir="ltr" style={{ ...fill, opacity: k, fontFamily: mono, color: "white" }}>
    {[[0, 20], [76, 16], [364, 20]].map(([x, width]) =>
      <div key={x} style={{
        ...pos(x, y - 10, width, 76), background: "repeating-linear-gradient(-45deg,#9142ff18 0 2px,#9142ff39 2px 3px)",
        borderInline: ".6px solid #b76eff", transformOrigin: "top", transform: `scaleY(${k})`,
      }}>
        <div style={{ ...pos(-.5, 76, width, gap - 75), borderInline: ".6px dashed #daceff" }} />
        <div style={{ ...pos(-.5, gap, width, 4), borderInline: "1px solid", ...center }}><span style={{ width, height: .6, background: "white" }} /></div>
        <span style={{ ...pos(-16, gap + 7, width + 32), textAlign: "center", fontSize: 10, fontWeight: 500 }}>{width} px</span>
      </div>
    )}
  </div>
}

function DateTile({ ar }: { ar: boolean }) {
  return <div style={{ width: 56, height: 66, overflow: "hidden", textAlign: "center", borderRadius: 11, ...raised(3), background: surface }}>
    <div style={{ background: "var(--bh-bg-danger-default, #e8172c)", color: "white", fontSize: 12, fontWeight: 600, lineHeight: "23px" }}>{ar ? "مارس" : "MAR"}</div>
    <div style={{ fontSize: 27, fontWeight: 600, letterSpacing: ar ? 0 : "-.055em", lineHeight: "43px" }}>{ar ? "١٢" : "12"}</div>
  </div>
}

function Locale({ t }: { t: number }) {
  const flip = ease(t, 6.53, .82)
  const enter = out(t, 4.48, .66)
  const hide = ease(t, 8.55, .31)
  const ar = t >= 6.88
  const title = (1 - ease(t, 6.44, .36) + out(t, 7.05, .48)) * enter
  const x = 437 + 1046 * flip
  return <>
    <Placed x={ar ? 1470 : 450} y={468 + 78 * (1 - title)} style={{ opacity: title * (1 - hide) }}>
      <div dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"} style={{
        width: 602, letterSpacing: ar ? 0 : "-.075em", color: "white",
        fontWeight: 600, fontSize: ar ? 107 : 137, lineHeight: ar ? 1.35 : 1,
      }}>
        <div>{ar ? "من اليمين" : "Left to"}</div>
        <div style={{ ...row, gap: 26, color: lime }}>
          {ar ? "إلى اليسار" : "right"}
          <div style={{ transform: `translateX(${(ar ? -1 : 1) * (title - 1) * 125}px)` }}>
            {ar ? <ArrowBack style={{ width: 106, height: 106 }} /> : <ArrowForward style={{ width: 132, height: 132 }}/>}
          </div>
        </div>
      </div>
    </Placed>
    <Placed x={x - 69 + 138 * flip} y={741 + 48 * (1 - enter) + 198 * (ease(t, 6.53, .26) - ease(t, 7.09, .26))}
      z={2.56 - .14 * press(t, 6.5)} style={{ opacity: enter * (1 - hide) }}>
      <div style={{ ...center, background: "white", padding: 3, borderRadius: 13, ...raised(4) }}>
        <SegmentedControl aria-label="Language" value={t < 6.53 ? "en" : "ar"}>
          <SegmentedControlItem value="en" style={{ width: 78 }}>English</SegmentedControlItem>
          <SegmentedControlItem value="ar" style={{ width: 78 }} lang="ar">العربية</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </Placed>
  </>
}

/** One frame carries the bell, toast and dialog. The padding stays 20px at both ends. */
function Shell({ t }: { t: number }) {
  const toast = ease(t, 1.59, .78)
  const dialog = ease(t, 3.94, .91)
  const flip = ease(t, 6.53, .82)
  const ar = flip > .5
  const slide = ease(t, 8.67, .86)
  const w = mix(84, 384, toast)
  const h = 84 + 12 * toast + 214 * dialog
  const scale = 3.56 - 1.26 * dialog + .08 * Math.sin(dialog * Math.PI) - .16 * Math.sin(flip * Math.PI)
  const x = 960 + 388 * (dialog - flip * 2) - 210 * slide
  const tileY = 20 + 128 * dialog
  const iconX = mix(w / 2, 48, toast)
  const iconY = mix(h / 2, tileY + 28 + 5 * dialog, toast)
  const spin = Math.sin(t * 31) * 19 * Math.exp(-Math.max(0, t - .28) * 3.5) * out(t, .18, .08)
  const flag = pop(t, .16, .47) * (1 - ease(t, 1.48, .22))
  const calendar = ease(t, 4.03, .38)
  const show = out(t, 2, .44) * (1 - ease(t, 3.83, .28))
  const reveal = out(t, 4.39, .49)
  const swapText = 1 - ease(t, 6.53, .19) + out(t, 7.17, .28)
  const tileLeft = mix(iconX, 336, flip)
  const cta = mix(w - 66, 246, dialog) - 108 * flip
  return <Placed x={x} y={540 - 36 * Math.sin(Math.PI * flip)} z={scale * (1 - .052 * press(t, 1.5)) * (1 - slide * .16)}
    angle={-3 * Math.sin(Math.PI * flip)} style={{ opacity: 1 - slide }}>
    <Scene direction={ar ? "rtl" : "ltr"} brand="blue" style={{
      position: "relative", width: w, height: h, borderRadius: mix(25, 16, toast), background: surface, ...raised(7),
    }}>
      {dialog > 0 && <div style={{ ...pos(0, 0, w, dialog * 128), borderRadius: "16px 16px 0 0", overflow: "hidden" }}>
        <img src={cover} alt="" style={{ width: w, height: 128, objectFit: "cover", objectPosition: "50% 54%", transform: `scale(${1.2 - .2 * dialog + .014 * (t - 4)})` }} />
        <div style={{ ...pos(340 - 328 * flip, 12), opacity: reveal }}><Button size="icon-sm" shape="pill" variant="white" aria-label="Close"><Close /></Button></div>
      </div>}
      {calendar < 1 && <Placed x={iconX} y={iconY} z={1 - calendar}>
        <div style={{ ...center, width: 56, height: 56, background: `rgba(50,118,255,${toast * .1})`, borderRadius: 16 }}>
          <Notifications style={{ width: 46 - 16 * toast, height: 46 - 16 * toast, color: brand, transformOrigin: "50% 25%", transform: `rotate(${spin}deg)` }} />
          <Placed x={49} y={8} z={flag}>
            <div style={{ ...center, width: 24, height: 24, border: "2px solid white", background: "#f12c42", color: "white", fontSize: 12, fontWeight: 600, borderRadius: 20 }}>1</div>
          </Placed>
        </div>
      </Placed>}
      {calendar > 0 && <Placed x={tileLeft} y={iconY - 21 * Math.sin(Math.PI * flip)} z={calendar}><DateTile ar={ar} /></Placed>}
      {show > 0 && <div style={{ ...pos(92 + 20 * (1 - show), 25), opacity: show, whiteSpace: "nowrap" }}>
        <div className="bh-text-body-md-semibold">You’re invited</div>
        <div className="bh-text-body-md-regular" style={{ color: muted }}>Nile Jazz Night</div>
      </div>}
      {reveal > 0 && <div style={{ ...pos(ar ? 20 : 92, tileY - 2 + 14 * (1 - reveal), 272), opacity: reveal * swapText, textAlign: "start" }}>
        <div className="bh-text-heading-xs-semibold">{ar ? "ليلة الجاز على النيل" : "Nile Jazz Night"}</div>
        <div className="bh-text-body-sm-regular" style={{ color: muted }}>{ar ? "الجمعة ١٢ مارس · ٧:٣٠ مساءً" : "Friday, March 12 · 7:30 PM"}</div>
        <div style={{ ...row, marginTop: 6 }}>
          {[1, 4, 5, 2].map((n, i) => <img key={n} src={portraits[n]} alt="" style={{
            width: 23, height: 23, borderRadius: 20, outline: "1.25px solid white", marginInlineStart: i ? -5 : 0,
            transform: `scale(${pop(t, 4.29 + .07 * i, .48)})`,
          }}/>)}
          <span className="bh-text-body-xs-medium" style={{ color: muted, marginInlineStart: 8 }}>{ar ? "و١٨ آخرون" : "+18 going"}</span>
        </div>
      </div>}
      {t > 2 && <>
        <Placed x={mix(70, 314, flip)} y={h - 40} style={{ opacity: ease(t, 4.41, .36) * swapText }}>
          <Button variant="secondary" size="lg" style={{ width: 100 }}>{ar ? "ربما" : "Maybe"}</Button>
        </Placed>
        <Placed x={cta} y={mix(48, 270, dialog)} z={1 - .08 * (press(t, 3.94) + press(t, 8.5))} style={{ opacity: out(t, 2.17, .24) }}>
          <Button size="lg" style={{ width: mix(92, 236, dialog) }}>
            <span style={{ opacity: swapText }}>{dialog < .5 ? "View" : ar ? "احجز مقعدك" : "Reserve seats"}</span>
            <ArrowForward data-icon="inline-end" data-rtl-flip="true" />
          </Button>
        </Placed>
      </>}
      <Guides t={t} y={tileY} h={h} />
    </Scene>
  </Placed>
}

function Drawer({ t }: { t: number }) {
  const open = ease(t, 8.67, .86)
  const exit = ease(t, 11.52, .76)
  const scale = 2.25
  const fold = ease(t, 11.76, .52)
  const n = t < 10.24 ? 1 : 2
  const item = (i: number) => ({ opacity: out(t, 8.98 + .07 * i, .43), transform: `translateX(${-38 * (1 - out(t, 8.98 + .07 * i, .57))}px)` })
  return <>
    <div style={{ ...fill, left: 820, clipPath: `inset(0 0 0 ${100 * (1 - open)}%)`, opacity: 1 - exit, overflow: "hidden" }}>
      <img alt="" src={cover} style={{ ...fill, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.36 - .03 * (t - 8.5)})` }}/>
      <div style={{ ...fill, background: "linear-gradient(15deg,#070c2bec,#07184b12 80%)" }}/>
      <div lang="ar" dir="rtl" style={{ ...pos(100, 518 + 90 * (1 - open), 838), opacity: out(t, 9.07, .57), textAlign: "right", color: "white", fontSize: 148, fontWeight: 700, lineHeight: 1.36 }}>
        ليلة الجاز<br/><span style={{ color: lime }}>على النيل</span>
      </div>
    </div>
    <Placed x={432 - 932 * (1 - open) + 528 * exit} y={540} z={scale * (1 - .16 * exit)}>
      <Scene direction="rtl" brand="blue" style={{ position: "relative", width: 384 - 292 * fold, height: 480 - 388 * fold, background: surface, ...raised(7), borderRadius: 24 * exit, overflow: "hidden" }}>
        <div style={{ ...fill, opacity: 1 - ease(t, 11.55, .27) }}>
          <div style={{ ...pos(24, 24, 336), ...row, justifyContent: "space-between", ...item(0) }}>
            <h1 className="bh-text-heading-sm-semibold">تفاصيل الحجز</h1>
            <Button variant="ghost" size="icon-md" aria-label="إغلاق"><Close /></Button>
          </div>
          <div style={{ ...pos(24, 88, 336, 70), ...row, gap: 16, ...item(1) }}>
            <DateTile ar />
            <div>
              <div className="bh-text-body-md-semibold">ليلة الجاز على النيل</div>
              <div className="bh-text-body-sm-regular" style={{ color: muted }}>الجمعة ١٢ مارس</div>
            </div>
          </div>
          <div className="bh-text-body-sm-medium" style={{ ...pos(24, 183, 336), ...row, gap: 18, ...item(2) }}>
            <span style={{ ...row, gap: 6 }}><LocationOn className="size-5" />قاعة الكورنيش</span>
            <span style={{ ...row, gap: 6 }}><Schedule className="size-5"/>٧:٣٠ مساءً</span>
          </div>
          <div style={{ ...pos(24, 232, 336, 85), borderBlock: "1px solid var(--bh-border-subtle)", ...row, justifyContent: "space-between", ...item(3) }}>
            <span className="bh-text-body-md-medium">عدد المقاعد</span>
            <SegmentedControl aria-label="عدد المقاعد" value={String(n)}>
              {["١", "٢", "٣", "٤"].map((v, i) => <SegmentedControlItem key={v} value={String(i + 1)} style={{ width: 42 }}>{v}</SegmentedControlItem>)}
            </SegmentedControl>
          </div>
          <div style={{ ...pos(24, 343, 336), ...item(4) }}>
            <ToggleField controlPosition="end" checked label="ذكّرني قبل الحفل بساعة" />
          </div>
        </div>
        <Placed x={192 - 146 * fold} y={mix(436, 240, ease(t, 11.52, .59)) - 194 * fold} z={1 - .084 * press(t, 11.5) + .45 * fold}>
          <Button size="lg" style={{ width: mix(336, 40, exit), borderRadius: 8 + exit * 14, padding: 0, overflow: "hidden" }}>
            {t < 11.67 ? <><ConfirmationNumber data-icon="inline-start" />{n === 1 ? "حجز مقعد" : "تأكيد حجز مقعدين"}</> : <Check />}
          </Button>
        </Placed>
      </Scene>
    </Placed>
    <Pointer t={t} x={263} y={624} at={10.24} />
    <Pointer t={t} x={369} y={993} at={11.5} />
  </>
}

export function Invite({ t }: { t: number }) {
  const unfold = ease(t, 4, .78)
  return <div style={{ ...fill, background: cobalt }}>
    <div style={{ ...fill, opacity: unfold, background: night }} />
    <Sonar t={t} alpha={1 - .8 * unfold} />
    <div style={{ ...fill, background: pearl, opacity: ease(t, 11.52, .76) }}/>
    <div style={{ ...pos(78, 65), ...row, gap: 14, color: "white", fontWeight: 600, fontSize: 36, letterSpacing: "-.045em", opacity: 1 - ease(t, 3.94, .42) }}>
      <Logo />Banhaten
    </div>
    {t > 4 && t < 9.1 && <Locale t={t}/>}
    {t < 9.54 && <Shell t={t}/>}
    <Pointer t={t} x={1048} y={625} at={1.5} />
    <Pointer t={t} x={1447} y={565} at={3.94} />
    <Pointer t={t} x={481} y={747} at={6.5} />
    <Pointer t={t} x={444} y={826} at={8.5} />
    {t >= 8.67 && <Drawer t={t} />}
  </div>
}

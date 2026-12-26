import * as React from "react"
import {
  ArrowForwardIcon,
  CalendarMonthIcon,
  CheckIcon,
  LocationOnIcon,
  ShuffleIcon,
} from "@/components/ui/icons"

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { brandThemes, radiusModes } from "../../app/navigation"
import { cast } from "../../lib/portraits"
import { useLanguage } from "../widget"
import type { BentoSettings } from "./BentoPage"
import { Language, Night, Palette } from "./Features"

const nile = new URL("./nile.webp", import.meta.url).href

export function Studio(settings: BentoSettings) {
  const { t } = useLanguage()
  const { brand, setBrand, radius, setRadius, flipMode, flipType } = settings

  function shuffle() {
    const choices = brandThemes.filter(({ id }) => id !== brand)
    setBrand(choices[Math.floor(Math.random() * choices.length)].id)
    setRadius(radiusModes[(radiusModes.findIndex(({ id }) => id === radius) + 1) % radiusModes.length].id)
    flipMode()
    flipType()
  }

  return (
    <main className="bento-grid bento-studio">
      <div className="bento-tile bento-intro">
        <h1>{t("One invite.", "دعوة واحدة.")} <span>{t("Your style.", "بأسلوبك.")}</span></h1>
        <p>{t("RSVP, then change the colors, corners or language. Your reply stays put.",
          "أكّد حضورك ثم غيّر الألوان أو الزوايا أو اللغة. سيبقى ردّك كما هو.")}</p>
        <button type="button" onClick={shuffle}>
          <ShuffleIcon aria-hidden /> {t("Shuffle styles", "جرّب نمطًا آخر")}
        </button>
      </div>
      <Invitation />
      <Palette brand={brand} setBrand={setBrand} />
      <Language flipLanguage={settings.flipLanguage} />
      <section className="bento-tile bento-shape">
        <h2 className="bento-caption">{t("Corner styles", "شكل الزوايا")}</h2>
        <div className="bento-radii" role="group" aria-label={t("Corner style", "شكل الزوايا")}>
          {radiusModes.map(({ id, label }) => (
            <button
              type="button" key={id} data-radius={id} aria-pressed={radius === id}
              onClick={() => setRadius(id)}
            >
              {t(label, { sharp: "حادة", rounded: "دائرية", default: "عادية" }[id])}
            </button>
          ))}
        </div>
      </section>
      <Night dark={settings.dark} flipMode={flipMode} />
    </main>
  )
}

function Invitation() {
  const [going, setGoing] = React.useState(false)
  const { n, t } = useLanguage()
  return (
    <article className="bento-tile bento-invite">
      <img className="bento-poster" src={nile} alt="" fetchPriority="high" />
      <div className="bento-rsvp">
        <h2>{t("Sunset on the Nile", "غروب على النيل")}</h2>
        <p><CalendarMonthIcon aria-hidden /> {t("Friday, 18 December · 4 pm", "الجمعة ١٨ ديسمبر · ٤ مساءً")}</p>
        <p><LocationOnIcon aria-hidden /> {t("Garden City, Cairo", "جاردن سيتي، القاهرة")}</p>
        <div className="bento-attendees">
          <AvatarGroup aria-hidden>
            {cast.slice(0, 3).map((person) => (
              <Avatar key={person.name} size="sm">
                <AvatarImage src={person.portrait} alt="" />
                <AvatarFallback>{person.name[0]}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <span aria-live="polite">{t(n(going ? 9 : 8) + " going", n(going ? 9 : 8) + " مشاركين")}</span>
        </div>
        <Button className="w-full" size="lg" aria-pressed={going} onClick={() => setGoing(!going)}>
          {going ? (
            <><CheckIcon aria-hidden data-icon="inline-start" /> {t("You’re going", "ستشارك")}</>
          ) : (
            <>{t("Count me in", "سأشارك")} <ArrowForwardIcon aria-hidden data-icon="inline-end" data-rtl-flip="true" /></>
          )}
        </Button>
      </div>
    </article>
  )
}

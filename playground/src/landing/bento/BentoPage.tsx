import * as React from "react"
import {
  ArrowForward, GridView, Tune,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { DirectionProvider } from "@/hooks/use-direction"
import { getInitialBrandTheme, getInitialDirection, getInitialRadiusMode, getInitialTheme, useDocumentMode } from "../../app/app-mode"
import { LanguageProvider, useLanguage } from "../widget"
import { Highlights } from "./Highlights"
import { Studio } from "./Studio"
import "./bento.css"
import "./studio.css"

const logo = new URL("../../../../Logo/Banhaten logo.png", import.meta.url).href

// Both views edit the same settings. Keep the experiment local to this page.
function useBentoSettings() {
  const [brand, setBrand] = React.useState(() => getInitialBrandTheme("blue"))
  const [theme, setTheme] = React.useState(getInitialTheme)
  const [direction, setDirection] = React.useState(getInitialDirection)
  const [radius, setRadius] = React.useState(getInitialRadiusMode)
  const [geist, setGeist] = React.useState(true)
  const dark = theme === "dark"
  const arabic = direction === "rtl"
  useDocumentMode(theme, direction, brand, radius,
    geist ? "geist-sans" : "inter", geist ? "ibm-plex-sans-arabic" : "noto-sans-arabic")

  return {
    direction, arabic, dark, brand, setBrand, radius, setRadius, geist,
    flipMode: () => setTheme(dark ? "light" : "dark"),
    flipLanguage: () => setDirection(arabic ? "ltr" : "rtl"),
    flipType: () => setGeist(!geist),
  }
}

export type BentoSettings = ReturnType<typeof useBentoSettings>

export default function BentoPage({ studio }: { studio: boolean }) {
  const settings = useBentoSettings()
  const { direction, arabic, dark } = settings
  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [studio])
  React.useEffect(() => {
    const previous = document.title
    const section = studio ? (arabic ? "الاستوديو" : "Studio") : (arabic ? "أبرز المزايا" : "Highlights")
    document.title = section + (arabic ? " – نظام تصميم بنهاتن" : " – Banhaten Design System")
    return () => { document.title = previous }
  }, [arabic, studio])

  return (
    <DirectionProvider dir={direction}>
      <LanguageProvider arabic={arabic}>
        <div className="bento" data-studio={studio} data-dark={dark} dir={direction}>
          <div className="bento-frame">
            <Header studio={studio} flipLanguage={settings.flipLanguage} />
            {studio ? <Studio {...settings} /> : <Highlights {...settings} />}
          </div>
        </div>
      </LanguageProvider>
    </DirectionProvider>
  )
}

function Header({ studio, flipLanguage }: { studio: boolean; flipLanguage: () => void }) {
  const { arabic, t } = useLanguage()
  return (
    <header className="bento-head">
      <a className="bento-brand" href="#overview">
        <img src={logo} width={32} height={32} alt="" />
        {t("Banhaten", "بنهاتن")}
      </a>
      <nav className="bento-views" aria-label={t("Bento views", "طرق العرض")}>
        <a href="#bento" aria-current={studio ? undefined : "page"}>
          <GridView aria-hidden /> {t("Highlights", "أبرز المزايا")}
        </a>
        <a href="#bento/studio" aria-current={studio ? "page" : undefined}>
          <Tune aria-hidden /> {t("Studio", "الاستوديو")}
        </a>
      </nav>
      <div className="bento-links">
        <a className="bento-docs" href="#overview">{t("Docs", "الدليل")}</a>
        <button type="button" lang={arabic ? "en" : "ar"} onClick={flipLanguage}>
          {t("العربية", "English")}
        </button>
        <a href="#installation" className="bento-start">
          {t("Get started", "ابدأ الآن")} <ArrowForward aria-hidden data-rtl-flip="true" />
        </a>
      </div>
    </header>
  )
}

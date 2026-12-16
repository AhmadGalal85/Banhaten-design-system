import * as React from "react"
import { ArrowForward, DarkMode, LightMode } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { DirectionProvider } from "@/hooks/use-direction"
import { version } from "../../../package.json"
import { getInitialBrandTheme, getInitialDirection, getInitialTheme, useDocumentMode } from "../app/app-mode"
import { arabicBrandNames, brandThemes } from "../app/navigation"
import { cast } from "../lib/portraits"
import { LanguageProvider, useLanguage } from "./widget"
import "./inspect.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

// Hash links share the display settings that the docs read on entry.
function useDisplaySetting<T extends string>(key: string, initial: () => T) {
  const [value, setValue] = React.useState(initial)
  return [value, (next: T) => {
    const url = new URL(window.location.href)
    url.searchParams.set(key, next)
    window.history.replaceState(window.history.state, "", url)
    setValue(next)
  }] as const
}

export default function InspectPage() {
  const [dir, setDir] = useDisplaySetting("dir", getInitialDirection)
  const [mode, setMode] = useDisplaySetting("theme", getInitialTheme)
  const [accent, setAccent] = useDisplaySetting("brand", () => getInitialBrandTheme("blue"))
  const themeIndex = brandThemes.findIndex(({ id }) => id === accent)
  const nextTheme = brandThemes[(themeIndex + 1) % brandThemes.length]
  const [guides, setGuides] = React.useState(true)
  const arabic = dir === "rtl"
  const dark = mode === "dark"
  const switchLanguage = () => setDir(arabic ? "ltr" : "rtl")
  const themesLabel = arabic ? `${brandThemes.length.toLocaleString("ar-EG")} سمات` : `${brandThemes.length} themes`
  const themeButton = (
    <button
      className="inspect-theme"
      type="button"
      aria-label={arabic ? `${themesLabel}، التبديل إلى ${arabicBrandNames[nextTheme.id]}` : `${themesLabel}, switch to ${nextTheme.label}`}
      onClick={() => setAccent(nextTheme.id)}
    >
      {themesLabel}
      <span className="inspect-spectrum" aria-hidden>
        {[0, 1, 2, 3].map((offset) => (
          <span key={offset} data-theme={brandThemes[(themeIndex + offset) % brandThemes.length].id} />
        ))}
      </span>
    </button>
  )
  const phrase = (
    <span className="inspect-phrase" tabIndex={guides ? 0 : undefined}>
      {arabic ? "نظام تصميم" : "Design System"}
    </span>
  )
  const guidesToggle = (
    <Toggle
      className="inspect-switch"
      aria-label={arabic ? "إظهار الشبكة والإطار" : "Show grid and outline"}
      checked={guides}
      onCheckedChange={setGuides}
    />
  )
  useDocumentMode(mode, dir, accent, "default", "geist-sans", "ibm-plex-sans-arabic")
  React.useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }) }, [])
  React.useEffect(() => {
    document.title = arabic ? "نظام تصميم بنهاتن – مكوّنات رياكت تدعم العربية والإنجليزية" : "Banhaten Design System – React components for English and Arabic"
  }, [arabic])

  return (
    <DirectionProvider dir={dir}>
      <LanguageProvider arabic={arabic}>
        <div className="inspect-page" dir={dir} data-guides={guides}>
          <header className="inspect-bar">
            <a href="#overview" className="inspect-brand">
              <img src={logo} alt="" width="32" height="32" />
              <span>{arabic ? "بنهاتن" : "Banhaten"}</span>
            </a>
            <a href="#changelog" dir="ltr" className="inspect-version">v{version}</a>
            <nav className="bh-text-body-sm-regular" aria-label={arabic ? "التنقّل" : "Main"}>
              <a href="#overview-components">{arabic ? "المكوّنات" : "Components"}</a>
              <a href="#examples">{arabic ? "أمثلة" : "Examples"}</a>
              <a href="#overview">{arabic ? "الدليل" : "Docs"}</a>
            </nav>
            <button type="button" className="inspect-locale" lang={arabic ? "en" : "ar"} onClick={switchLanguage}>
              {arabic ? "English" : <ArabicWord usage="header" />}
            </button>
            <Button
              variant="ghost" size="icon-md" shape="pill"
              aria-label={dark ? (arabic ? "الوضع الفاتح" : "Light mode") : (arabic ? "الوضع الداكن" : "Dark mode")}
              onClick={() => setMode(dark ? "light" : "dark")}
            >
              {dark ? <LightMode aria-hidden /> : <DarkMode aria-hidden />}
            </Button>
          </header>

          <main className="inspect-canvas">
            <div className="inspect-stage">
              <div className="inspect-title">
                <h1 className="inspect-line">
                  {arabic ? <>{phrase} <span>بنهاتن</span></> : <><span>Banhaten</span> {phrase}</>}
                </h1>
                <p className="inspect-description">
                  <span className="inspect-line">
                    <span className="inspect-group inspect-components">
                      {arabic ? "مكوّنات رياكت" : "React components"} <Faces />
                    </span>
                    <span className="inspect-group">
                      {arabic ? "مع" : "in"} <span>{themeButton}{arabic ? "،" : ","}</span>
                    </span>
                  </span>
                  <span className="inspect-line">
                    <span className="inspect-group">
                      {arabic ? (
                        <>تدعم {guidesToggle}</>
                      ) : (
                        <>
                          built <span className="inspect-for">
                            <span className="sr-only">for</span>
                            <span aria-hidden>f</span>{guidesToggle}<span aria-hidden>r</span>
                          </span>
                        </>
                      )}
                    </span>
                    <button type="button" className="inspect-group inspect-bilingual" onClick={switchLanguage}
                      aria-label={arabic ? "العربية وEnglish، التبديل إلى الإنجليزية" : "English and العربية, switch to Arabic"}>
                      {arabic ? <ArabicWord usage="object" /> : <span>English</span>}
                      <svg className="inspect-arrows" viewBox="0 0 40 32" fill="none" stroke="currentColor"
                        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 10h29m-7-7 7 7-7 7" />
                        <path d="M35 22H6m7 7-7-7 7-7" />
                      </svg>
                      {arabic ? <span className="inspect-script" lang="en" dir="ltr">English</span> : <ArabicWord usage="label" />}
                    </button>
                  </span>
                </p>
                <span className="sr-only" role="status">
                  {arabic ? `اللون الحالي ${arabicBrandNames[accent]}` : `Current theme ${brandThemes[themeIndex].label}`}
                </span>
              </div>
              <div className="inspect-actions">
                <Button asChild size="xl" shape="pill">
                  <a href="#installation">
                    {arabic ? "ابدأ الآن" : "Get started"} <ArrowForward aria-hidden data-icon="inline-end" data-rtl-flip="true" />
                  </a>
                </Button>
                <Button asChild size="xl" shape="pill" variant="secondary">
                  <a href="#overview-components">{arabic ? "تصفّح المكوّنات" : "View components"}</a>
                </Button>
              </div>
            </div>
          </main>
        </div>
      </LanguageProvider>
    </DirectionProvider>
  )
}

function ArabicWord({ usage }: { usage: "header" | "label" | "object" }) {
  return (
    <span className="inspect-arabic" lang="ar" dir="rtl">
      العربية
      <span aria-hidden>{usage === "object" ? "الْعَرَبِيَّةَ" : "الْعَرَبِيَّة"}</span>
    </span>
  )
}

function Faces() {
  const { t } = useLanguage()
  const [first, setFirst] = React.useState(0)
  return (
    <button className="inspect-faces" type="button"
      aria-label={t("Show other avatars", "عرض صور أخرى")} onClick={() => setFirst((value) => (value + 1) % cast.length)}>
      {[0, 1, 2].map((offset) => {
        const person = cast[(first + offset) % cast.length]
        return (
          <Avatar key={person.name} size="3xl">
            <AvatarImage src={person.portrait} alt={t(person.name, person.nameAr)} />
            <AvatarFallback>{person.name}</AvatarFallback>
          </Avatar>
        )
      })}
    </button>
  )
}

import * as React from "react"
import { DarkMode, LightMode } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import { ExplorationsPage } from "./explorations-page"
import { ShowcasePage } from "./showcase-page"

export default function Gallery({ hash }: { hash: string }) {
  const { settings, update } = useAppearanceSettings()
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  const review = hash === "#explorations" || hash.startsWith("#explorations-")
  const arabic = direction === "rtl"
  const dark = theme === "dark"
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont)

  React.useLayoutEffect(() => {
    document.title = review ? "Banhaten Explorations" : "Banhaten Showcase"
    const section = document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView({ behavior: "instant" })
    else window.scrollTo({ top: 0, behavior: "instant" })
  }, [hash, review])

  return (
    <DirectionProvider dir={direction}>
      <div className="min-h-screen bg-background text-foreground" lang={arabic ? "ar" : "en"}>
        <header className="sticky top-0 z-40 border-b border-border bg-background">
          <nav className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center gap-2 px-3 py-2 sm:gap-4 sm:px-8">
            <a className="flex items-center gap-2 text-sm font-semibold" href="#showcase" aria-current={review ? undefined : "page"}>
              <img src="/favicon.svg" width="28" height="28" alt="" />
              <span className="max-sm:sr-only">{arabic ? "معرض بنهاتن" : "Banhaten Showcase"}</span>
            </a>
            <a className="text-sm hover:underline" href="#covers">{arabic ? "الأغلفة" : "Covers"}</a>
            <a className="text-sm hover:underline aria-[current=page]:font-semibold" href="#explorations" aria-current={review ? "page" : undefined}>
              {arabic ? "التجارب" : "Explorations"}
            </a>
            <Button className="ms-auto" variant="ghost" size="sm" lang={arabic ? "en" : "ar"}
              onClick={() => update({ direction: arabic ? "ltr" : "rtl" })}>
              {arabic ? "English" : "العربية"}
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={() => update({ theme: dark ? "light" : "dark" })}
              aria-label={arabic ? (dark ? "الوضع الفاتح" : "الوضع الداكن") : (dark ? "Light mode" : "Dark mode")}>
              {dark ? <LightMode aria-hidden /> : <DarkMode aria-hidden />}
            </Button>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
          {review ? <div dir="ltr" lang="en"><ExplorationsPage /></div> : <ShowcasePage />}
        </main>
      </div>
    </DirectionProvider>
  )
}

import * as React from "react"
import { createRoot } from "react-dom/client"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import { ShowcaseFeature } from "../../../showcase/showcase-feature"
import { exampleSeeds } from "../../app/examples/categories"
import { staticPageDefinitions } from "../../app/page-definitions"
import { brandThemes } from "../../app/navigation"
import "../../../showcase/index.css"

const logo = new URL("../../../../Logo/Banhaten logo.png", import.meta.url).href
const components = staticPageDefinitions.filter(page => page.group === "Components").length

/** Blob URL supports native seeking and downloads even with no file server. */
function unpackMovie() {
  const element = document.getElementById("movie")!
  const source = element.textContent!
  const chunks: Uint8Array<ArrayBuffer>[] = []
  for (let i = 0; i < source.length; i += 65536) {
    const bytes = atob(source.slice(i, i + 65536))
    const chunk = new Uint8Array(bytes.length)
    for (let j = 0; j < bytes.length; j++) chunk[j] = bytes.charCodeAt(j)
    chunks.push(chunk)
  }
  element.remove()
  return URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }))
}

const movie = unpackMovie()
const poster = document.getElementById("poster")!.textContent!

function Presentation() {
  const [arabic, setArabic] = React.useState(navigator.language.startsWith("ar"))
  const dir = arabic ? "rtl" : "ltr"
  const n = (value: number) => value.toLocaleString(arabic ? "ar-EG" : "en-US")
  React.useLayoutEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = arabic ? "ar" : "en"
  }, [dir, arabic])
  return (
    <DirectionProvider dir={dir}>
      <main className="mx-auto grid min-h-dvh content-start gap-6 px-4 pb-6 text-[var(--bh-content-default)] md:px-10"
        style={{ maxWidth: "clamp(1024px, 228dvh - 530px, 1440px)", paddingTop: "clamp(24px, 50dvh - 390px, 80px)" }}>
        <header className="flex items-center justify-between gap-3 border-b border-[var(--bh-border-subtle)] pb-5">
          <h1 className="flex items-center gap-3 bh-text-heading-sm-semibold">
            <img width="36" height="36" alt="" className="rounded-[var(--bh-radius-lg-8)]" src={logo} />
            {arabic ? "نظام تصميم بنهاتن" : "Banhaten Design System"}
          </h1>
          <Button size="sm" variant="outline" onClick={() => setArabic(!arabic)}>
            <span lang={arabic ? "en" : "ar"}>{arabic ? "English" : "العربية"}</span>
          </Button>
        </header>
        <ShowcaseFeature arabic={arabic} movie={movie} poster={poster} />
        <footer className="-mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[var(--bh-content-muted)] bh-text-body-sm-medium">
          <span>{n(components)} {arabic ? "مكوّنًا" : "components"}</span>
          <span>{n(brandThemes.length)} {arabic ? "سمات" : "brand themes"}</span>
          <span>{n(exampleSeeds.length)} {arabic ? "مثالًا تطبيقيًا" : "product examples"}</span>
        </footer>
      </main>
    </DirectionProvider>
  )
}

createRoot(document.getElementById("root")!).render(<Presentation />)

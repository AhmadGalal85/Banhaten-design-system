import * as React from "react"
import {
  Close, CropFree, GridView, History, Image, PhotoLibrary, Search, Sell,
} from "@nine-thirty-five/material-symbols-react/rounded"

import { getInitialDirection, useDocumentMode } from "@/app/app-mode"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Toggle } from "@/components/ui/toggle"
import { DirectionProvider } from "@/hooks/use-direction"
import { colors, Gallery, searchSaves } from "./spacing-gallery"
import { Guides, InspectorPanel, nearestGroup, useSpacing } from "./spacing-inspector"
import "./spacing.css"

const contexts = [["Isolated", CropFree], ["Wireframe", GridView], ["Gallery", PhotoLibrary]] as const
const presets = [["Idle", Search], ["Recent", History], ["Tagged", Sell], ["Results", Image]] as const
type Context = typeof contexts[number][0]
type Preset = typeof presets[number][0]
const samples = [["Architecture", "عمارة"], ["Flowers", "زهور"], ["Landscape", "طبيعة"]]

function Choices<T extends string>({ label, options, value, choose }: {
  label: string; options: readonly (readonly [T, typeof Search])[]; value: T; choose: (next: T) => void
}) {
  return (
    <div className="ss-choices" role="group" aria-label={label}>
      {options.map(([name, Icon]) => (
        <button type="button" key={name} aria-pressed={value === name} onClick={() => choose(name)}>
          <Icon aria-hidden />{name}
        </button>
      ))}
    </div>
  )
}

export default function SpacingPage() {
  const [context, setContext] = React.useState<Context>("Isolated")
  const [guides, setGuides] = React.useState(true)
  const [dir, setDir] = React.useState(getInitialDirection)
  const rtl = dir === "rtl"
  const copy = (en: string, ar: string) => rtl ? ar : en
  const inspector = useSpacing(guides)
  const { layout, select, hover } = inspector
  const input = React.useRef<HTMLInputElement>(null)
  const [panel, setPanel] = React.useState<"recent" | "palette" | null>("recent")
  const terms = samples.map(([en, ar]) => copy(en, ar))
  const [recent, setRecent] = React.useState(terms)
  const [tag, setTag] = React.useState("")
  const [query, setQuery] = React.useState("")
  const [artOnly, setArtOnly] = React.useState(false)
  const [color, setColor] = React.useState("")
  const filtered = Boolean(query || tag || artOnly || color)
  const searchText = [tag, query].filter(Boolean).join(" ")
  const matches = React.useMemo(() => searchSaves(searchText, color, artOnly), [searchText, color, artOnly])
  const state: Preset = panel ? (tag ? "Tagged" : "Recent") : filtered ? "Results" : "Idle"

  useDocumentMode("dark", "ltr", "blue", "default", "geist-sans", "ibm-plex-sans-arabic")
  React.useLayoutEffect(() => {
    document.title = "Spacing studio — Banhaten"
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  function switchContext(next: Context) {
    if (next === context) return
    setContext(next)
    setGuides(next !== "Gallery")
    hover(null)
  }

  function preset(next: Preset) {
    setQuery("")
    setTag(next === "Tagged" ? terms[0] : next === "Results" ? terms[1] : "")
    setArtOnly(false)
    setColor("")
    const expanded = next === "Recent" || next === "Tagged"
    setPanel(expanded ? "recent" : null)
    select(next === "Recent" ? "recent" : next === "Tagged" ? "tag" : "bar")
  }

  function search(value: string) {
    const text = value.trim()
    const term = terms.find(item => item.toLowerCase() === text.toLowerCase()) ?? text
    if (term) {
      setRecent([term, ...recent.filter(item => item.toLowerCase() !== term.toLowerCase())].slice(0, 3))
      setTag(term)
    }
    setQuery("")
    setPanel(null)
    select("bar")
    input.current?.blur()
  }

  function changeLanguage() {
    setDir(rtl ? "ltr" : "rtl")
    const translate = (value: string) => samples.find(pair => pair.includes(value))?.[rtl ? 0 : 1] ?? value
    setTag(translate(tag))
    setRecent(recent.map(translate))
  }

  return (
    <div className="ss-studio" dir="ltr" lang="en" data-context={context} data-guides={guides}>
      <header className="ss-header">
        <div className="ss-brand">
          <a href="#showcase" aria-label="Back to Banhaten Showcase"><img src="/favicon.svg" width="28" height="28" alt="" /></a>
          <h1>Spacing studio</h1>
        </div>
        <Choices label="Context" options={contexts} value={context} choose={switchContext} />
        <div className="ss-options">
          <button type="button" lang={rtl ? "en" : "ar"} onClick={changeLanguage}>{copy("العربية", "English")}</button>
          <label>Guides<Toggle aria-label="Guides" checked={guides}
            onCheckedChange={on => { setGuides(on); hover(null) }} /></label>
        </div>
      </header>

      <main className="ss-workspace">
        <section className="ss-stage" aria-label="Search preview" onClick={event => {
          if (!(event.target as Element).closest(".ss-preview, .ss-dock, .ss-legend")) setPanel(null)
        }}>
          {context !== "Isolated" && <Gallery wireframe={context === "Wireframe"} matches={matches} rtl={rtl} />}
          {guides && <div className="ss-legend">
            <span data-kind="padding"><i />Padding</span>
            <span data-kind="gap"><i />Gap</span>
          </div>}
          <div className="ss-position">
            <div className="ss-preview">
              <DirectionProvider dir={dir}>
                <div dir={dir} lang={rtl ? "ar" : "en"} ref={inspector.root}
                  onKeyDown={event => {
                    if (event.key === "Escape" && !event.nativeEvent.isComposing) {
                      setPanel(null)
                      input.current?.blur()
                    }
                  }}
                  onPointerOver={event => { if (guides) hover(nearestGroup(event.target as Element)) }}
                  onPointerLeave={() => hover(null)}
                  onClickCapture={event => {
                    const id = nearestGroup(event.target as Element)
                    if (id && guides) select(id)
                  }}>
                  <div {...layout("stack")}>
                    {panel === "recent" && (
                      <div className="ss-surface ss-recent" {...layout("recent")}>
                        <div {...layout("heading")}>
                          <h2 data-part="Title">{copy("Recent searches", "عمليات البحث الأخيرة")}</h2>
                          <button type="button" data-part={recent.length ? "Clear all" : "Restore"}
                            onClick={() => { setRecent(recent.length ? [] : terms); select("recent") }}>
                            {recent.length ? copy("Clear all", "مسح الكل") : copy("Restore", "استعادة")}
                          </button>
                        </div>
                        {recent.length ? <div {...layout("list")}>
                          {recent.map(term => (
                            <div {...layout("row")} key={term}>
                              <button type="button" {...layout("label")} onClick={() => search(term)}>
                                <span data-part="History icon"><History aria-hidden /></span>
                                <span data-part="Term" dir="auto">{term}</span>
                              </button>
                              <button type="button" className="ss-icon" data-part="Remove"
                                aria-label={copy("Remove ", "حذف ") + term} onClick={() => setRecent(recent.filter(item => item !== term))}>
                                <Close aria-hidden />
                              </button>
                            </div>
                          ))}
                        </div> : <p data-part="Empty message">{copy("No recent searches", "لا توجد عمليات بحث حديثة")}</p>}
                      </div>
                    )}
                    {panel === "palette" && (
                      <div className="ss-surface ss-palette" {...layout("palette")} role="group" aria-label="Color filters">
                        {colors.map(([en, ar, token]) => (
                          <button key={en} data-part={en} title={copy(en, ar)} aria-label={copy(en, ar)}
                            style={{ background: "var(--bh-" + token + ")" }} aria-pressed={color === en}
                            onClick={() => { setColor(color === en ? "" : en); setPanel(null); select("tools") }} />
                        ))}
                        <button className="ss-icon" aria-label={copy("Clear color", "مسح اللون")} data-part="Clear"
                          onClick={() => { setColor(""); setPanel(null); select("tools") }}><Close aria-hidden /></button>
                      </div>
                    )}
                    <InputGroup className="ss-surface ss-bar" {...layout("bar")}>
                      <div {...layout("field")}>
                        <button type="button" className="ss-icon" data-part="Search"
                          aria-label={copy("Search", "بحث")} onClick={() => query ? search(searchText) : input.current?.focus()}>
                          <Search aria-hidden />
                        </button>
                        {tag && <button type="button" {...layout("tag")} aria-label={copy("Remove tag ", "حذف الوسم ") + tag}
                          onClick={() => { setTag(""); select("field"); input.current?.focus() }}>
                          <span data-part="Term" dir="auto">{tag}</span><span data-part="Remove"><Close aria-hidden /></span>
                        </button>}
                        <InputGroupInput data-part="Input" ref={input} type="text" role="searchbox" autoComplete="off"
                          aria-label={copy("Search your saves", "ابحث في المحفوظات")}
                          placeholder={tag ? copy("Search", "بحث") : copy("Search your saves", "ابحث في المحفوظات")}
                          value={query}
                          onChange={event => { setQuery(event.target.value); setPanel(null) }}
                          onFocus={() => { if (!query) setPanel("recent") }}
                          onClick={() => { if (!query) setPanel("recent") }}
                          onKeyDown={event => {
                            if (event.nativeEvent.isComposing) return
                            if (event.key === "Enter") search(searchText)
                            if (event.key === "Backspace" && !query) setTag("")
                          }} />
                        {query && <button type="button" data-part="Clear" className="ss-icon" aria-label={copy("Clear text", "مسح النص")}
                          onClick={() => { setQuery(""); setPanel("recent"); input.current?.focus() }}><Close aria-hidden /></button>}
                      </div>
                      <div {...layout("tools")}>
                        <button type="button" className="ss-icon" data-part="Illustrations"
                          aria-pressed={artOnly} title={copy("Illustrations only", "الرسوم فقط")}
                          aria-label={copy("Illustrations only", "الرسوم فقط")}
                          onClick={() => { setArtOnly(!artOnly); setPanel(null) }}><Image aria-hidden /></button>
                        <button type="button" className="ss-icon" data-part="Color"
                          aria-label={copy("Filter by color", "تصفية حسب اللون")} title={copy("Filter by color", "تصفية حسب اللون")}
                          aria-expanded={panel === "palette"} onClick={() => { setPanel(panel === "palette" ? null : "palette"); select("palette") }}>
                          <span className="ss-wheel" style={color ? { background: "var(--bh-" + colors.find(item => item[0] === color)![2] + ")" } : undefined} />
                        </button>
                      </div>
                    </InputGroup>
                  </div>
                </div>
              </DirectionProvider>
              {guides && <Guides inspector={inspector} />}
              {filtered && <div className="ss-count" role="status">
                {matches.length ? matches.length + copy(matches.length === 1 ? " save" : " saves", " من المحفوظات") : copy("No matches", "لا توجد نتائج")}
                <button type="button" onClick={() => preset("Idle")}>{copy("Clear filters", "مسح الفلاتر")}</button>
              </div>}
            </div>
          </div>
          <div className="ss-dock">
            <Choices label="Search state" options={presets} value={state} choose={preset} />
          </div>
        </section>
        {guides && <InspectorPanel inspector={inspector} rtl={rtl} />}
      </main>
    </div>
  )
}

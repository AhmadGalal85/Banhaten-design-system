import { useState, type ComponentType, type ReactNode } from "react"
import {
  Add, ArrowBack, ArrowDownward, ArrowForward, ArrowUpward, Check, ChevronLeft, ChevronRight,
  Close, CreditCard, CropFree, Brush as BrushIcon, Palette as PaletteIcon, PhotoCamera, Grain, Bolt, Movie, MusicNote, Photo, Cloud, Download, Edit, KeyboardArrowUp, KeyboardArrowDown,
  Folder, FormatBold, FormatItalic, FormatUnderlined, GridView, Language,
  Layers, Link, Lock, MyLocation, OpenInNew, Person, Public, Remove, Search,
  Settings, Visibility, VisibilityOff, Workspaces,
} from "@nine-thirty-five/material-symbols-react/rounded"
import { Star } from "@nine-thirty-five/material-symbols-react/rounded/filled"

import { Checkbox } from "@/components/ui/checkbox"
import { MenuPreview } from "@/components/ui/menu"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import town from "@/assets/images/art-23.jpg"
import gate from "@/assets/images/art-06.jpg"
import market from "@/assets/images/art-02.jpg"
import stars from "@/assets/images/art-08.jpg"
import aya from "@/assets/avatars/avatar-08.jpg"
import ali from "@/assets/avatars/avatar-01.jpg"
import nour from "@/assets/avatars/avatar-02.jpg"
import sam from "@/assets/avatars/avatar-05.jpg"
import dunes from "@/assets/images/art-13.jpg"
import hills from "@/assets/images/art-14.jpg"
import sky from "@/assets/images/art-12.jpg"
import city from "@/assets/images/art-05.jpg"
import sunset from "@/assets/images/art-15.jpg"
import cosmos from "@/assets/images/art-19.jpg"
import pond from "@/assets/images/art-17.jpg"
import citrus from "@/assets/images/art-16.jpg"
import night from "@/assets/images/art-25.jpg"
import bloom from "@/assets/images/nature-04.jpg"
import iris from "@/assets/images/nature-07.jpg"
import petals from "@/assets/images/nature-09.jpg"
import glass from "@/assets/images/nature-10.jpg"

function Surface({ children, wide = false }: { children: ReactNode, wide?: boolean }) {
  return <MenuPreview role="group" className={wide ? "fw-menu fw-wide" : "fw-menu"}>{children}</MenuPreview>
}

// Each bar inherits its width from the rendered label, even after a selection changes.
function Text({ children }: { children: ReactNode }) {
  return <span className="fw-mask fw-text"><span>{children}</span></span>
}

function Heading({ children, meta }: { children: ReactNode, meta?: ReactNode }) {
  return <div className="fw-heading"><Text>{children}</Text>{meta && <small><Text>{meta}</Text></small>}</div>
}

function Picture({ src, round = false }: { src: string, round?: boolean }) {
  return <span className="fw-mask fw-picture" data-round={round}><img alt="" src={src} /></span>
}

type Entry = [label: string, icon?: typeof Add | string, detail?: string, shortcut?: string]

function Choices({ title, items, initial = 0, avatars, shortcuts }: {
  title?: string, items: Entry[], initial?: number, avatars?: boolean, shortcuts?: boolean
}) {
  const [current, select] = useState(initial)
  return <>
    {title && <Heading>{title}</Heading>}
    {items.map(([label, Icon, detail, key], i) => (
      <button key={label} className="fw-row" aria-pressed={current === i} onClick={() => select(i)}>
        {typeof Icon === "string" ? <Picture src={Icon} round={avatars} /> : Icon && <span className="fw-mask fw-icon"><Icon /></span>}
        <span className="fw-name"><Text>{label}</Text>{detail && <small><Text>{detail}</Text></small>}</span>
        {key && <kbd><Text>{key}</Text></kbd>}
        {!shortcuts && current === i && <span className="fw-mask fw-icon"><Check /></span>}
      </button>
    ))}
  </>
}

function Profile() {
  return <Surface>
    <div className="fw-row fw-profile">
      <Picture src={aya} round />
      <div className="fw-name"><Text>Aya Hassan</Text><small><Text>aya@banhaten.com</Text></small></div>
    </div>
    <hr />
    <Choices shortcuts items={[
      ["Profile", Person, undefined, "⇧⌘P"], ["Billing", CreditCard, undefined, "⌘B"], ["Settings", Settings, undefined, "⌘,"],
    ]} />
    <hr />
    <label className="fw-row"><span className="fw-mask fw-icon"><Cloud /></span><Text>Cloud sync</Text>
      <span className="fw-mask fw-control"><Toggle aria-label="Cloud sync" size="sm" defaultChecked /></span>
    </label>
  </Surface>
}

function Gallery({ title, items }: { title: string, items: [string, string][] }) {
  const [picked, setPicked] = useState(0)
  return <Surface wide>
    <Heading>{title}</Heading>
    <div className="fw-grid">
      {items.map(([label, src], i) => <button key={src} aria-pressed={picked === i} onClick={() => setPicked(i)}>
        <span className="fw-mask fw-art"><img alt="" src={src} /></span>
        <Text>{label}</Text>
      </button>)}
    </div>
  </Surface>
}

function Camera() {
  const [direction, setDirection] = useState("Pan left")
  const [zoom, setZoom] = useState(38)
  const moves = [["Tilt up", KeyboardArrowUp], ["Pan left", ChevronLeft], ["Center", MyLocation], ["Pan right", ChevronRight], ["Tilt down", KeyboardArrowDown]] as const
  return <Surface wide>
    <Heading meta={direction}>Camera move</Heading>
    <div className="fw-pad">
      {moves.map(([label, Icon]) => <button key={label} className="fw-mask" aria-label={label} aria-pressed={label === direction} onClick={() => setDirection(label)}><Icon /></button>)}
    </div>
    <div className="fw-row fw-zoom">
      <button aria-label="Zoom out" onClick={() => setZoom(Math.max(0, zoom - 10))}><Remove /></button>
      <Slider size="sm" ariaLabels={["Zoom"]} value={[zoom]} onValueChange={([v]) => setZoom(v)} />
      <button aria-label="Zoom in" onClick={() => setZoom(Math.min(100, zoom + 10))}><Add /></button>
    </div>
  </Surface>
}

// These demos show a fixed dark-to-light scale from the active brand.
const tones = [
  ["Strong", "--bh-colors-brand-surface-strong-light"],
  ["Bold", "--bh-colors-brand-surface-bold-light"],
  ["Base", "--bh-colors-brand-surface-base"],
  ["Border", "--bh-colors-brand-border-border-subtle"],
  ["Soft", "--bh-colors-brand-surface-soft-light"],
] as const
const inks = tones.map(([, token]) => `var(${token})`)

function Palette() {
  const [copy, setCopy] = useState("")
  async function copyColor(token: string) {
    const color = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
    try {
      await navigator.clipboard.writeText(color)
      setCopy("Copied " + color)
    } catch { setCopy(color) }
  }
  return <Surface wide>
    <div className="fw-row fw-profile">
      <span className="fw-mask fw-icon"><PaletteIcon /></span>
      <div className="fw-name"><Text>Brand palette</Text><small aria-live="polite"><Text>{copy || "Select a shade to copy"}</Text></small></div>
    </div>
    <div className="fw-palette">{tones.map(([label, token], i) =>
      <button key={token} aria-label={"Copy " + label} onClick={() => copyColor(token)}>
        <span className="fw-mask"><span style={{ background: inks[i] }} /></span>
        <Text>{label}</Text>
      </button>)}</div>
  </Surface>
}

function Ratios() {
  const [ratio, setRatio] = useState("16:9")
  return <Surface wide>
    <Heading>Aspect ratio</Heading>
    <div className="fw-grid fw-ratios">
      {["1:1", "4:5", "3:2", "16:9", "9:16", "2:1"].map(label => {
        const [w, h] = label.split(":").map(Number)
        return <button key={label} aria-pressed={ratio === label} onClick={() => setRatio(label)}>
          <span className="fw-mask"><i style={{ aspectRatio: `${w} / ${h}`, ...(w > h ? { width: "var(--bh-space-5xl-24)" } : { height: "var(--bh-space-4xl-20)" }) }} /></span>
          <Text>{label}</Text>
        </button>
      })}
    </div>
  </Surface>
}

function Options({ title, labels, check = false }: { title: string, labels: string[], check?: boolean }) {
  return <>
    <Heading>{title}</Heading>
    {labels.map((label, i) => <label key={label} className="fw-row">
      <Text>{label}</Text>
      <span className="fw-mask fw-control">
        {check ? <Checkbox defaultChecked={i < 2} aria-label={label} /> : <Toggle size="sm" aria-label={label} defaultChecked={i !== 1} />}
      </span>
    </label>)}
  </>
}

function Range({ label, start, onChange }: { label: string, start: number, onChange?: (v: number) => void }) {
  const [value, setValue] = useState(start)
  return <div className="fw-range">
    <Heading meta={value + "%"}>{label}</Heading>
    <Slider size="sm" ariaLabels={[label]} value={[value]} onValueChange={([v]) => {
      setValue(v)
      onChange?.(v)
    }} />
  </div>
}

function Adjustments() {
  const [exposure, setExposure] = useState(56)
  const [contrast, setContrast] = useState(42)
  return <Surface wide>
    <div className="fw-mask fw-banner">
      <img src={city} alt="Hillside village" style={{ filter: `brightness(${exposure * 2}%) contrast(${contrast + 50}%)` }} />
    </div>
    <Range label="Exposure" start={exposure} onChange={setExposure} />
    <Range label="Contrast" start={contrast} onChange={setContrast} />
  </Surface>
}

function Comparison() {
  const [split, setSplit] = useState(41)
  return <Surface wide>
    <Heading meta="After">Before</Heading>
    <div className="fw-mask fw-banner fw-compare">
      <img alt="Water lilies in color" src={pond} />
      <img alt="" src={pond} style={{ filter: "grayscale(1)", clipPath: `inset(0 ${100-split}% 0 0)` }} />
      <i style={{ left: split + "%" }} />
      <input aria-label="Compare original and color" type="range" value={split} onChange={e => setSplit(+e.target.value)} />
    </div>
  </Surface>
}

function LayersPanel() {
  const [hidden, setHidden] = useState<string[]>([])
  return <Surface wide>
    <Heading meta="3 layers">Layers</Heading>
    {([["Flower", bloom], ["Texture", glass], ["Background", sky]] as const).map(([label, src]) => {
      const off = hidden.includes(label)
      return <button className="fw-row" key={label} aria-pressed={!off} onClick={() => setHidden(off ? hidden.filter(x => x !== label) : [...hidden, label])}>
        <Picture src={src} /><Text>{label}</Text>
        <span className="fw-icon fw-mask">{off ? <VisibilityOff /> : <Visibility />}</span>
      </button>
    })}
    <hr /><Range label="Opacity" start={82} />
  </Surface>
}

function SearchMenu() {
  const [query, setQuery] = useState("")
  const projects: Entry[] = [["Nile after dark", night, "Edited just now"], ["Citrus studies", citrus, "Edited yesterday"], ["Old Cairo", city, "Edited 3 days ago"]]
  const results = projects.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
  return <Surface wide>
    <div className="fw-row fw-search">
      <Search /><input aria-label="Search projects" placeholder="Search projects…" value={query} onChange={e => setQuery(e.target.value)} />
      {query && <button aria-label="Clear search" onClick={() => setQuery("")}><Close /></button>}
    </div>
    <hr />
    <Choices key={query} title={query ? results.length ? "Results" : "No projects found" : "Recent"} items={results} shortcuts />
  </Surface>
}

function Calendar() {
  const [date, setDate] = useState(new Date(2026, 11, 23))
  const year = date.getFullYear()
  const month = date.getMonth()
  const offset = new Date(year, month, 1).getDay()
  const count = new Date(year, month + 1, 0).getDate()
  return <Surface wide>
    <div className="fw-row fw-month">
      <button aria-label="Previous month" onClick={() => setDate(new Date(year, month - 1, 1))}><ChevronLeft /></button>
      <Text>{date.toLocaleString("en-US", { month: "long", year: "numeric" })}</Text>
      <button aria-label="Next month" onClick={() => setDate(new Date(year, month + 1, 1))}><ChevronRight /></button>
    </div>
    <div className="fw-calendar">
      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => <small key={d}><Text>{d}</Text></small>)}
      {Array.from({ length: count }, (_, i) => <button key={i} style={i === 0 ? { gridColumnStart: offset + 1 } : {}} aria-pressed={date.getDate() === i + 1} onClick={() => setDate(new Date(year, month, i + 1))}><Text>{i + 1}</Text></button>)}
    </div>
  </Surface>
}

function ColorPicker() {
  const [tone, setTone] = useState(2)
  return <Surface>
    <Heading meta={tones[tone][0]}>Fill color</Heading>
    <div className="fw-mask fw-banner">
      <span className="fw-fill" style={{ background: inks[tone] }} />
    </div>
    <div className="fw-swatches">
      {tones.map(([label], i) =>
        <button className="fw-mask" key={label} aria-label={label} aria-pressed={tone === i} onClick={() => setTone(i)}>
          <span style={{background: inks[i]}} />
        </button>)}
    </div>
  </Surface>
}

function Rating() {
  const [rating, setRating] = useState(4)
  return <Surface>
    <Heading>How did this turn out?</Heading>
    <div className="fw-stars">
      {[1,2,3,4,5].map(n => <button key={n} className="fw-mask" aria-label={n + " stars"} aria-pressed={rating === n} onClick={() => setRating(n)}>
        <Star style={{color: n <= rating ? "var(--accent)" : "var(--line)"}} />
      </button>)}
    </div>
    <textarea aria-label="Feedback" placeholder="What could be better?" rows={2} />
  </Surface>
}

function SettingsMenu({ title, items, initial = 0 }: {title: string, items: Entry[], initial?: number}) {
  return <Surface><Choices title={title} items={items} initial={initial} /></Surface>
}

function Storage() {
  const files = [
    ["Images", 38, inks[2]], ["Videos", 23, inks[3]], ["Audio", 11, inks[1]],
  ] as const
  const [active, setActive] = useState<number>()
  return <Surface wide>
    <Heading meta="72 of 100 GB">Storage</Heading>
    <span className="fw-mask fw-storage">
      {files.map(([name, size, color], i) => <i key={name} style={{
        width: size + "%", background: color, filter: active === undefined || active === i ? "" : "saturate(.1)",
      }} />)}
    </span>
    {files.map(([name, size, color], i) => (
      <button className="fw-row" key={name} aria-pressed={active === i} onClick={() => setActive(active === i ? undefined : i)}>
        <span className="fw-mask fw-dot"><i style={{background: color}} /></span>
        <Text>{name}</Text><small><Text>{size} GB</Text></small>
      </button>
    ))}
  </Surface>
}

function Gradient() {
  const [angle, setAngle] = useState(34)
  const [chosen, choose] = useState(1)
  const colors = [[0, 2], [1, 3], [2, 4], [0, 4], [4, 2, 0]].map(stops =>
    stops.map(stop => inks[stop]).join(", ")
  )
  return <Surface wide>
    <Heading meta={Math.round(angle * 3.6) + "°"}>Gradient</Heading>
    <div className="fw-mask fw-banner"><span className="fw-fill" style={{background: `linear-gradient(${angle*3.6}deg, ${colors[chosen]})`}} /></div>
    <div className="fw-swatches">
      {colors.map((color, i) => <button key={color} className="fw-mask" aria-label={"Gradient " + (i+1)} aria-pressed={chosen === i} onClick={() => choose(i)}>
        <span style={{background: "linear-gradient(135deg," + color + ")"}} />
      </button>)}
    </div>
    <div className="fw-range"><Slider size="sm" ariaLabels={["Gradient rotation"]} value={[angle]} onValueChange={([v]) => setAngle(v)} /></div>
  </Surface>
}

function ActivityChart() {
  const values = [20, 32, 18, 44, 35, 68, 72, 52, 88, 64, 46, 77]
  const [active, setActive] = useState(8)
  return <Surface wide>
    <Heading meta={"Dec " + (active + 1)}>Daily renders</Heading>
    <strong className="fw-number"><Text>{values[active]} renders</Text></strong>
    <div className="fw-bars">
      {values.map((value, i) => <button className="fw-mask" key={i} aria-label={`December ${i+1}, ${value} renders`}
        aria-pressed={i === active} onClick={() => setActive(i)} style={{height: value + "%"}}><i /></button>)}
    </div>
    <div className="fw-row"><small><Text>Dec 1</Text></small><small><Text>Dec 12</Text></small></div>
  </Surface>
}

function Brush() {
  const [size, setSize] = useState(45)
  const [color, setColor] = useState(inks[2])
  return <Surface wide>
    <Heading meta={Math.round(size / 4) + 1 + " px"}>Brush size</Heading>
    <div className="fw-mask fw-banner fw-stroke">
      <svg viewBox="0 0 224 88" fill="none"><path d="M23 60 C88 -12 51 91 121 40 S125 93 203 31" stroke={color} strokeLinecap="round" strokeWidth={Math.round(size / 4) + 1} /></svg>
    </div>
    <div className="fw-swatches">
      {inks.map((c, i) =>
        <button className="fw-mask" aria-pressed={c === color} key={c} aria-label={"Ink " + (i+1)} onClick={() => setColor(c)}><span style={{background:c}} /></button>)}
    </div>
    <div className="fw-range"><Slider size="sm" ariaLabels={["Brush size"]} value={[size]} onValueChange={([v]) => setSize(v)} /></div>
  </Surface>
}

function Chips({ title, labels }: { title: string, labels: string[] }) {
  const [picked, setPicked] = useState([0, 2, 5])
  return <Surface wide>
    <Heading meta={picked.length + " selected"}>{title}</Heading>
    <div className="fw-chips">
      {labels.map((label, i) => <button key={label} aria-pressed={picked.includes(i)}
        onClick={() => setPicked(picked.includes(i) ? picked.filter(v => v !== i) : [...picked, i])}>
        <Text>{label}</Text>
      </button>)}
    </div>
  </Surface>
}

function Lettering() {
  const [font, setFont] = useState("var(--bh-font-family)")
  return <Surface>
    <Heading>Title treatment</Heading>
    <div className="fw-mask fw-banner fw-specimen"><span style={{fontFamily:font}}>{font === "var(--bh-font-family-arabic)" ? "أب" : "Aa"}</span></div>
    <div className="fw-chips">
      {Object.entries({Body:"var(--bh-font-family)", Mono:"var(--bh-font-family-mono)", Arabic:"var(--bh-font-family-arabic)"}).map(([label, family]) =>
        <button key={label} aria-pressed={font === family} onClick={() => setFont(family)}><Text>{label}</Text></button>)}
    </div>
  </Surface>
}

function Filters() {
  const [selected, select] = useState(1)
  const options = [["Original","none"], ["Warm","sepia(.45) saturate(1.8)"], ["Mono","grayscale(1)"], ["Cool","hue-rotate(170deg)"]]
  return <Surface wide>
    <Heading meta={options[selected][0]}>Photo filter</Heading>
    <div className="fw-mask fw-banner"><img alt="Flower study" src={petals} style={{filter:options[selected][1]}} /></div>
    <div className="fw-filters">
      {options.map(([name, filter], i) => <button key={name} aria-label={name} aria-pressed={selected === i} className="fw-mask" onClick={() => select(i)}>
        <img src={petals} alt="" style={{filter}} />
      </button>)}
    </div>
  </Surface>
}

function Poster() {
  const [current, select] = useState(0)
  const posters = [["High tide", sky], ["After hours", night], ["Sundown", sunset]]
  return <Surface>
    <div className="fw-mask fw-banner fw-poster">
      <img src={posters[current][1]} alt="" /><span>{posters[current][0]}</span>
    </div>
    <div className="fw-row fw-month">
      <button aria-label="Previous cover" onClick={() => select((current+2)%3)}><ChevronLeft /></button>
      <Text>Cover {current+1} of 3</Text>
      <button aria-label="Next cover" onClick={() => select((current+1)%3)}><ChevronRight /></button>
    </div>
  </Surface>
}

function ProjectStatus() {
  const tasks = ["Select artwork", "Review colors", "Check contrast", "Export files"]
  const [done, setDone] = useState([true,true,true,false])
  const count = done.filter(Boolean).length
  return <Surface>
    <div className="fw-row">
      <span className="fw-mask fw-donut"><i style={{background:`conic-gradient(var(--accent) ${count*25}%, var(--line) 0)`}} /></span>
      <div className="fw-name"><Text>Launch checklist</Text><small><Text>{count} of 4 complete</Text></small></div>
    </div>
    <hr />
    {tasks.map((task, i) => <label key={task} className="fw-row">
      <span className="fw-mask fw-control"><Checkbox checked={done[i]} onCheckedChange={value => setDone(done.map((v,j)=>i === j ? !!value : v))} /></span>
      <Text>{task}</Text>
    </label>)}
  </Surface>
}

function Toolbox() {
  const [tool, setTool] = useState("Brush")
  const tools = [["Brush", BrushIcon], ["Color", PaletteIcon], ["Crop", CropFree], ["Layers", Layers], ["Camera", PhotoCamera], ["Effects", Grain]] as const
  return <Surface wide>
    <Heading meta={tool}>Tools</Heading>
    <div className="fw-grid fw-ratios">
      {tools.map(([name, Icon]) => <button key={name} aria-pressed={tool === name} onClick={() => setTool(name)}>
        <span className="fw-mask"><Icon /></span><Text>{name}</Text>
      </button>)}
    </div>
  </Surface>
}

export const panels: [string, ComponentType][] = [
  ["Account", Profile],
  ["Illustration style", () => <Gallery title="Art direction" items={[["Golden hour", dunes], ["Botanical", pond], ["Dreamscape", cosmos], ["Minimal", sunset]]} />],
  ["Camera movement", Camera],
  ["Workspaces", () => <SettingsMenu title="Workspaces" items={[["Banhaten Studio", night, "Business plan"], ["Personal", bloom, "Pro plan"], ["Northwind", sky, "Free plan"]]} />],

  ["Color palette", Palette],
  ["Studio storage", Storage],
  ["Aspect ratio", Ratios],
  ["Activity", () => <Surface wide><Choices title="Notifications" avatars shortcuts items={[
    ["Ali shared a board", ali, "2 minutes ago"], ["Nour left a comment", nour, "18 minutes ago"], ["Sam invited you", sam, "1 hour ago"],
  ]} /></Surface>],

  ["Canvas", () => <Surface><Options title="Canvas" labels={["Snap to grid", "Show rulers", "Show guides", "Save automatically"]} /></Surface>],
  ["Layer visibility", LayersPanel],
  ["Generation settings", () => <Surface><Range label="Guidance" start={36} /><Range label="Detail" start={62} /><Range label="Variation" start={24} /></Surface>],
  ["Photographic styles", () => <Gallery title="Lighting" items={[["Soft light", bloom], ["Studio", iris], ["Backlight", petals], ["Cool", glass]]} />],

  ["Gradient builder", Gradient],
  ["Studio tools", Toolbox],
  ["Daily renders", ActivityChart],
  ["Cover preview", Poster],

  ["Search projects", SearchMenu],
  ["Sharing", () => <SettingsMenu title="Who can see this?" initial={1} items={[["Private", Lock, "Only you"], ["Workspace", Workspaces, "All team members"], ["Public", Public, "Anyone with the link"]]} />],
  ["Date", Calendar],
  ["View settings", () => <Surface><Options title="Show" labels={["Prompts", "Model names", "Favorites only"]} check /><hr /><Choices title="Sort by" items={[["Newest"], ["Oldest"], ["Most liked"]]} /></Surface>],

  ["Image adjustments", Adjustments],
  ["Before and after", Comparison],
  ["Color", ColorPicker],
  ["Crop", () => <SettingsMenu title="Crop preset" items={[["Freeform", CropFree], ["Square", GridView, undefined, "1:1"], ["Portrait", Person, undefined, "4:5"], ["Landscape", OpenInNew, undefined, "3:2"]]} />],

  ["Launch checklist", ProjectStatus],
  ["Photo filters", Filters],
  ["Mood tags", () => <Chips title="Mood" labels={["Dreamy","Bold","Warm","Retro","Surreal","Soft","Playful","Moody","Calm"]} />],
  ["Brush settings", Brush],

  ["Folders", () => <SettingsMenu title="Move to" initial={1} items={[["Brand assets", Folder], ["Campaign", Folder], ["Photography", Folder], ["Archive", Folder]]} />],
  ["Collections", () => <Gallery title="Collections" items={[["Florals", petals], ["Landscapes", hills], ["Skylines", night], ["Still life", citrus]]} />],
  ["Layer position", () => <SettingsMenu title="Arrange" items={[["Bring to front", Layers, undefined, "⇧⌘]"], ["Move up", ArrowUpward, undefined, "⌘]"], ["Move down", ArrowDownward, undefined, "⌘["], ["Move left", ArrowBack], ["Move right", ArrowForward]]} />],
  ["Team", () => <Surface wide><Choices avatars title="Assign to" initial={1} items={[["Aya Hassan", aya], ["Ali Omar", ali], ["Nour Salem", nour], ["Sam Ibrahim", sam]]} /></Surface>],

  ["Title treatment", Lettering],
  ["Media library", () => <SettingsMenu title="Library" items={[["Photos", Photo, "146 files"], ["Clips", Movie, "28 files"], ["Soundtracks", MusicNote, "12 files"]]} />],
  ["Storyboards", () => <Gallery title="Storyboard" items={[["Opening", town], ["Arrival", gate], ["Market", market], ["Nightfall", stars]]} />],
  ["Canvas size", () => <SettingsMenu title="New canvas" initial={1} items={[["Poster", undefined, "2480 × 3508 px"], ["Presentation", undefined, "1920 × 1080 px"], ["Social post", undefined, "1080 × 1080 px"]]} />],

  ["Format", () => <SettingsMenu title="Text style" items={[["Regular", Edit], ["Bold", FormatBold, undefined, "⌘B"], ["Italic", FormatItalic, undefined, "⌘I"], ["Underline", FormatUnderlined, undefined, "⌘U"]]} />],
  ["Fonts", () => <Surface><Choices title="Sans serif" initial={1} items={[["Inter"], ["Geist Sans"]]} /><hr /><Choices title="Arabic" items={[["Noto Sans Arabic"], ["IBM Plex Sans Arabic"]]} /></Surface>],
  ["Language", () => <SettingsMenu title="Language" items={[["English", Language], ["العربية", Language], ["Español", Language], ["Français", Language], ["日本語", Language]]} />],
  ["Reminders", () => <Surface><Options title="Email notifications" labels={["Generation finished", "Team mentions", "Weekly digest"]} /></Surface>],

  ["Render speed", () => <SettingsMenu title="Render speed" initial={1} items={[["Eco", Cloud, "4 credits per image"], ["Fast", Bolt, "8 credits per image"], ["Turbo", Bolt, "12 credits per image"]]} />],
  ["Image sources", () => <Gallery title="Reference images" items={[["Water lilies", pond], ["Citrus", citrus], ["Blue hour", sky], ["Iris", iris]]} />],
  ["Export channels", () => <Chips title="Publish to" labels={["Portfolio","Stories","Feed","Website","Behance","Dribbble","Newsletter"]} />],
  ["Export", () => <SettingsMenu title="Export as" items={[["PNG image", Download, undefined, "⇧⌘S"], ["JPEG image", Download], ["WebP image", Download], ["SVG vector", Download], ["Copy link", Link, undefined, "⌘C"]]} />],

  ["Upscale", () => <Surface wide><div className="fw-mask fw-banner"><img src={sky} alt="Cloud study" /></div><Choices title="Upscale" initial={1} items={[["2×", undefined, undefined, "2048 px"], ["4×", undefined, undefined, "4096 px"], ["8×", undefined, undefined, "8192 px"]]} /></Surface>],
  ["File types", () => <Surface><Options title="Include in export" labels={["Images", "Videos", "Upscales", "3D models"]} check /></Surface>],
  ["Quality", () => <SettingsMenu title="Render quality" initial={2} items={[["Draft", undefined, undefined, "5s"], ["Standard", undefined, undefined, "10s"], ["High", undefined, undefined, "20s"], ["Ultra", undefined, undefined, "45s"]]} />],
  ["Rating", Rating],
]


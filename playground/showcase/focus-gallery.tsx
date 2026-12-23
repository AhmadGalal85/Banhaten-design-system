import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react"
import { OpenInFull, Search } from "@nine-thirty-five/material-symbols-react/rounded"
import { ModalRoot, ModalHeader, ModalTitle, ModalBody, ModalContent, ModalTrigger, ModalCloseButton } from "@/components/ui/modal"
import { SkeletonText } from "@/components/ui/skeleton"
import { chartBlocks, getChartBlockSpec } from "@/components/ui/chart-block-data"
import type { ChartSpec } from "@/components/ui/chart-options"
import { chartExamples, chartFamilyLabels, type ChartExample } from "@/pages/charts/chart-examples"
import { panels } from "./focus-panels"
import { library } from "./focus-library"

const Chart = lazy(() => import("@/components/ui/data-chart").then(m => ({ default: m.DataChart })))
const Block = lazy(() => import("@/components/ui/chart-block").then(m => ({ default: m.ChartBlock })))

function Family({ options }: { options: ChartExample[] }) {
  const [index, select] = useState(0)
  const { title, spec } = options[index]
  return <>
    <select aria-label="Chart variant" value={index} onChange={event => select(Number(event.target.value))}>
      {options.map((example, i) => <option key={example.id} value={i}>{example.title}</option>)}
    </select>
    <Chart label={title} spec={spec} className="focus-plot" />
  </>
}

type Example = {
  id: string
  name: string
  group: string
  Panel: ComponentType
  Detail?: ComponentType
}

const studio = panels.map(([name, Panel], i) => ({ id: "studio-" + i, name, Panel, group: "Studio" }))
const components = Object.entries(library).flatMap(([group, demos]) =>
  Object.entries(demos).map(([id, Panel]) => ({
    id, Panel, group,
    name: id.split("-").map(part => part === "otp" ? "OTP" : part === "kbd" ? "Keyboard shortcuts" : part[0].toUpperCase() + part.slice(1)).join(" "),
  }))
)

const families = Object.entries(chartFamilyLabels).map(([key, name]) => ({
  id: "family-" + key, name: name + " charts", group: "Chart families",
  Panel: () => <Family options={chartExamples[key as keyof typeof chartExamples]} />,
}))

function companion(name: string, options: Record<string, Partial<ChartSpec>>): Example {
  const base = chartExamples.line[0]
  const variants = Object.entries(options).map(([title, overrides]) => ({
    ...base, id: title, title, spec: { ...base.spec, ...overrides },
  }))
  return { id: name.replaceAll(" ", "-").toLowerCase(), name, group: "Chart controls",
    Panel: () => <Family options={variants} /> }
}

const companions = [
  companion("Legend markers", {
    "Outlined circles": {legendIndicator:"circle-outline"},
    "Rounded squares": {legendIndicator:"rounded-square"},
    "Vertical bars": {legendIndicator:"vertical-bar"},
  }),
  companion("Curves and brush", {
    "Smooth": {curve:"smooth", brush:true}, "Stepped": {curve:"step", brush:true},
    "Bump": {curve:"bump", brush:true}, "Natural": {curve:"natural", brush:true},
  }),
  companion("Tooltip options", {
    "Fixed tooltip": {tooltipPosition:"fixed"}, "Floating tooltip": {tooltipPosition:"variable"},
    "Translucent": {tooltipSurface:"translucent"}, "No cursor": {tooltipCursor:false},
  }),
]
const blocks = chartBlocks.map(({id, title}) => {
  const spec = { ...getChartBlockSpec(id), legend: false }
  return {
    id: "block-" + id, name: title, group: "Chart blocks",
    Panel: () => <Chart label={title} spec={spec} className="focus-plot" />,
    Detail: () => <Block block={id} />,
  }
})

// Keep the studio opening. Alternate the remaining studies with the component collections.
export const gallery: Example[] = [
  ...studio.slice(0, 8),
  ...components.slice(0, 24),
  ...studio.slice(8, 20),
  ...components.slice(24, 48),
  ...families,
  ...studio.slice(20, 32),
  ...components.slice(48, 72),
  ...studio.slice(32),
  ...components.slice(72).filter(item => item.group !== "Compatibility"),
  ...companions, ...blocks,
  ...components.filter(item => item.group === "Compatibility"),
]

const groups = [...new Set(gallery.map(item => item.group))]
const heading = (item: Example) => item.group === "Compatibility" ? item.name + " · Deprecated" : item.name

export function GalleryIndex() {
  const destination = useRef<string | null>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const term = query.trim().toLowerCase().replaceAll("-", " ")
  const results = gallery.filter(item => (!category || item.group === category) &&
    (heading(item) + " " + item.group).toLowerCase().includes(term))
  function visit(id: string) {
    destination.current = id
    setOpen(false)
  }
  return <ModalRoot open={open} onOpenChange={value => {
    if (value) { setQuery(""); setCategory("") }
    setOpen(value)
  }}>
    <ModalTrigger asChild>
      <button className="focus-index-trigger" aria-label="Find an example" title="Find an example">
        <Search /><span>{gallery.length} examples</span>
      </button>
    </ModalTrigger>
    <ModalContent aria-describedby={undefined} onCloseAutoFocus={event => {
      if (!destination.current) return
      const cell = document.getElementById("example-" + destination.current)
      destination.current = null
      if (!cell) return
      event.preventDefault()
      cell.focus({preventScroll:true})
      cell.scrollIntoView({block:"center", behavior:"instant"})
    }}>
      <ModalHeader><ModalTitle>Find an example</ModalTitle><ModalCloseButton /></ModalHeader>
      <ModalBody>
        <div className="focus-index">
          <div className="focus-filters">
            <input autoFocus type="search" aria-label="Search examples" placeholder="Search examples"
              value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key !== "Enter" || !results.length || e.nativeEvent.isComposing) return
                visit((results.find(item => item.name.toLowerCase() === term) ?? results[0]).id)
              }} />
            <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">All categories ({gallery.length})</option>
              {groups.map(group => <option value={group} key={group}>
                {group} ({gallery.filter(item => item.group === group).length})
              </option>)}
            </select>
          </div>
          <div className="focus-results" key={category + term}>
            {!results.length && <p>No matching examples</p>}
            {groups.map(group => {
              const entries = results.filter(item => item.group === group)
              if (!entries.length) return null
              return <section key={group}>
                <h3>{group}</h3>
                {entries.map(item => <button key={item.id} onClick={() => visit(item.id)}>{heading(item)}</button>)}
              </section>
            })}
          </div>
        </div>
      </ModalBody>
    </ModalContent>
  </ModalRoot>
}

function Preview({ item }: {item: Example}) {
  const frame = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const { Panel, Detail } = item

  // Start animated examples near the viewport, then preserve their local state.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, {rootMargin:"30% 0%"})
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!ready) return
    const box = frame.current!
    const sample = box.firstElementChild as HTMLElement
    function fit() {
      const scale = Math.min(1, box.clientWidth / sample.scrollWidth, box.clientHeight / sample.offsetHeight)
      sample.style.transform = scale < 1 ? "scale(" + scale + ")" : ""
    }
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(sample)
    fit()
    return () => observer.disconnect()
  }, [ready])

  return <>
    <div ref={frame} className="focus-preview">
      <div className="focus-sample">
        {ready && <Suspense fallback={<SkeletonText lineCount={3} />}><Panel /></Suspense>}
      </div>
      <div className="focus-placeholder" aria-hidden="true">
        <SkeletonText lineCount={3} widths={["48%", "90%", "72%"]} />
      </div>
    </div>
    <ModalRoot>
      <ModalTrigger asChild>
        <button className="focus-caption" aria-label={"Expand " + item.name}>{heading(item)}<OpenInFull /></button>
      </ModalTrigger>
      <ModalContent aria-describedby={undefined} className="focus-detail">
        <ModalHeader><ModalTitle>{heading(item)}</ModalTitle><ModalCloseButton /></ModalHeader>
        <ModalBody>
          <div className="focus-full">
            <Suspense fallback={<SkeletonText lineCount={3} />}>{Detail ? <Detail /> : <Panel />}</Suspense>
          </div>
        </ModalBody>
      </ModalContent>
    </ModalRoot>
  </>
}

export function GalleryTile({item, index}: {item: Example, index: number}) {
  const {Panel, id, name, group} = item
  return <section id={"example-" + id} className="focus-cell" aria-label={name} tabIndex={-1} data-collection={group}>
    <div className="focus-stage" style={{animationDelay: `calc(var(--bh-duration-fast) + var(--bh-duration-default) * ${Math.min(index, 11)} / 3)`}}>
      {group === "Studio" ? <Panel /> : <Preview item={item} />}
    </div>
  </section>
}

import * as React from "react"

import { cn } from "@/lib/utils"

import { AppearanceContext } from "../appearance"
import { loadExampleScreen, starterIds, type ExampleModule } from "./catalog"
import { previewSize } from "./categories"
import type { ExampleMeta } from "./types"

/** Loads a screen module once and suspends until it is ready. */
const lazyScreens = new Map<string, React.LazyExoticComponent<ExampleModule["Screen"]>>()

function getLazyScreen(meta: ExampleMeta) {
  const key = `${meta.category}/${meta.id}`
  let Lazy = lazyScreens.get(key)
  if (!Lazy) {
    Lazy = React.lazy(async () => {
      const module = (await loadExampleScreen(meta)) as ExampleModule
      return { default: module.Screen }
    })
    lazyScreens.set(key, Lazy)
  }
  return Lazy
}

/** The gallery and standalone view reflow at the available width. Cover and
 * film compositions keep the original artboard dimensions. */
export function ExampleCanvas({ meta, bare = false, size = "native" }: {
  meta: ExampleMeta
  bare?: boolean
  size?: "native" | "responsive" | "viewport"
}) {
  const settings = React.useContext(AppearanceContext)
  const language = starterIds.includes(meta.id) ? settings.language : "en"
  const Screen = getLazyScreen(meta)
  const { width, height } = previewSize(meta)
  const native = size === "native"
  const content = (
    <React.Suspense fallback={
      <div aria-hidden="true" className="w-full animate-pulse bg-[var(--bh-bg-subtle)]" style={{ minHeight: height }} />
    }>
      <Screen language={language} />
    </React.Suspense>
  )

  if (meta.frame === "card") {
    const card = (
      <div data-example-id={meta.id} className="w-full min-w-0" style={native ? { width } : { maxWidth: width }}>
        {content}
      </div>
    )
    if (bare) return card
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center p-[clamp(12px,4%,32px)]",
          size === "responsive" ? "min-h-[var(--block-height)]" : "min-h-[28rem]",
          meta.kind === "original" || meta.id === "refund-status" ? "bg-[var(--bh-bg-default)]" : "bg-[var(--bh-bg-subtle)]"
        )}
        data-example-canvas="card"
      >
        {card}
      </div>
    )
  }

  const phone = meta.frame === "mobile"
  const dimensions = native
    ? { width, minHeight: height, height: phone ? height : undefined }
    : {
        width: "100%",
        maxWidth: phone ? width : undefined,
        minHeight: phone ? height : size === "viewport" ? "100svh" : "var(--block-height)",
      }

  return (
    <div
      className={cn("relative flex min-w-0 flex-col text-foreground", !phone && "bg-background")}
      data-example-canvas={meta.frame}
      data-example-id={meta.id}
      lang={language}
      style={dimensions}
    >
      {content}
    </div>
  )
}

/**
 * Renders children at `width` px and scales them down to the column width.
 * The outer box takes the scaled height so the page flows normally.
 */
export function ScaledFrame({
  children,
  className,
  fit = true,
  maxHeight,
  width,
}: {
  children: React.ReactNode
  className?: string
  /** false shows the screen at 100% with horizontal scrolling. */
  fit?: boolean
  /** Crop the scaled frame to this many px (thumbnails). */
  maxHeight?: number
  width: number
}) {
  const outerRef = React.useRef<HTMLDivElement>(null)
  const innerRef = React.useRef<HTMLDivElement>(null)
  const [outerWidth, setOuterWidth] = React.useState(0)
  const [innerHeight, setInnerHeight] = React.useState(0)

  React.useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const measure = () => {
      setOuterWidth(outer.clientWidth)
      setInnerHeight(inner.offsetHeight)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(outer)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [])

  const scale = fit && outerWidth ? Math.min(1, outerWidth / width) : 1
  const scaledHeight = innerHeight * scale
  const height = maxHeight ? Math.min(scaledHeight, maxHeight) : scaledHeight

  return (
    <div
      ref={outerRef}
      className={cn("relative w-full", fit ? "overflow-hidden" : "overflow-x-auto", className)}
      style={{ height: height || undefined }}
    >
      <div
        ref={innerRef}
        className="origin-top-left rtl:origin-top-right"
        style={{
          transform: scale === 1 ? undefined : `scale(${scale})`,
          width,
        }}
      >
        {children}
      </div>
    </div>
  )
}

/** Mounts children only once the box scrolls near the viewport. */
export function WhenVisible({
  children,
  minHeight,
}: {
  children: React.ReactNode
  minHeight: React.CSSProperties["minHeight"]
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node || visible) return
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "600px 0px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? children : null}
    </div>
  )
}

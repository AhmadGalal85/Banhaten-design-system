import * as React from "react"

import { cn } from "@/lib/utils"

import { AppearanceContext } from "../appearance"
import { loadExampleScreen, starterIds, type ExampleModule } from "./catalog"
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

/**
 * The screen at its native size: a 1440 desktop window, a 402 phone, or a
 * card on a padded canvas. Wrap it in ScaledFrame to fit narrower columns.
 */
export function ExampleCanvas({ meta, bare = false, responsive = false }: {
  meta: ExampleMeta
  bare?: boolean
  responsive?: boolean
}) {
  const settings = React.useContext(AppearanceContext)
  const language = starterIds.includes(meta.id) ? settings.language : "en"
  const Screen = getLazyScreen(meta)
  const fallback = (
    <div
      aria-hidden="true"
      className="h-full min-h-64 w-full animate-pulse bg-[var(--bh-bg-subtle)]"
    />
  )

  // Gallery tiles show a card on their own surface, without the padded canvas.
  if (meta.frame === "card" && bare) {
    return (
      <div className="w-max" data-example-id={meta.id}>
        <React.Suspense fallback={fallback}>
          <Screen language={language} />
        </React.Suspense>
      </div>
    )
  }

  if (meta.frame === "card") {
    return (
      <div
        className="flex min-h-[28rem] w-full items-center justify-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-6xl-32,32px)]"
        data-example-canvas="card"
        data-example-id={meta.id}
      >
        <React.Suspense fallback={fallback}>
          <Screen language={language} />
        </React.Suspense>
      </div>
    )
  }

  if (meta.frame === "mobile") {
    return (
      <div
        className="relative flex flex-col overflow-hidden bg-background text-foreground"
        data-example-canvas="mobile"
        data-example-id={meta.id}
        style={{ height: meta.figma.height, width: meta.figma.width }}
      >
        <React.Suspense fallback={fallback}>
          <Screen language={language} />
        </React.Suspense>
      </div>
    )
  }

  return (
    <div
      className="relative flex flex-col bg-background text-foreground"
      data-example-canvas="desktop"
      data-example-id={meta.id}
      lang={language}
      style={responsive ? { minHeight: "100svh", width: "100%" } : { minHeight: meta.figma.height, width: meta.figma.width }}
    >
      <React.Suspense fallback={fallback}>
        <Screen language={language} />
      </React.Suspense>
    </div>
  )
}

export function nativeWidth(meta: ExampleMeta) {
  return meta.frame === "card" ? 720 : meta.figma.width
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
  minHeight: number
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

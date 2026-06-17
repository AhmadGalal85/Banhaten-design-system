import {
  React,
  Badge,
  ButtonGroup,
  ButtonGroupItem,
  cn,
  type BackgroundFrame,
  type BackgroundGap,
  type BackgroundImplementationComponent,
  type BackgroundReviewMode,
  type BackgroundTest,
  type GapKind,
} from "./shared"
import { getGapAlternative } from "./gap-alternatives"
import { reviewModes } from "./review-modes"
import { translateBackgroundText } from "./rtl-translations"

export function BackgroundComparison({
  mode,
  test,
}: {
  mode: BackgroundReviewMode
  test: BackgroundTest
}) {
  if (mode === "reference") {
    return (
      <ReferenceFrame
        alt={`${test.title} original reference`}
        frame={test.frame}
        src={test.referenceImage}
      />
    )
  }

  if (mode === "split") {
    return <SplitComparisonFrame test={test} />
  }

  return (
    <ImplementationFrame
      closeEnough={mode === "close-enough"}
      inspection={mode === "inspection"}
      test={test}
      variant={mode === "rtl" ? "rtl" : "implementation"}
    />
  )
}

function SplitComparisonFrame({ test }: { test: BackgroundTest }) {
  const [splitPosition, setSplitPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const Implementation = test.Implementation

  const updateSplitFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const frame = event.currentTarget
    const rect = frame.getBoundingClientRect()
    const stageWidth = Math.max(1, frame.scrollWidth)
    const pointerX = event.clientX - rect.left + frame.scrollLeft
    const rawPercent = (pointerX / stageWidth) * 100
    const nextPercent = Math.min(95, Math.max(5, Math.round(rawPercent)))

    setSplitPosition(nextPercent)
  }

  return (
    <div
      className="background-slider-frame"
      data-background-inspection="false"
      data-split-position={splitPosition}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
        updateSplitFromPointer(event)
      }}
      onPointerMove={(event) => {
        if (isDragging) updateSplitFromPointer(event)
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId)
        setIsDragging(false)
      }}
      onPointerCancel={() => setIsDragging(false)}
      style={
        {
          ...getFrameStyle(test.frame),
          "--background-split-position": `${splitPosition}%`,
        } as React.CSSProperties
      }
    >
      <div className="background-slider-stage">
        <div className="background-slider-layer background-slider-reference">
          <img alt={`${test.title} original reference`} src={test.referenceImage} />
        </div>

        <div className="background-slider-layer background-slider-implementation">
          <div
            className="background-slider-artboard"
            style={getArtboardStyle(test.frame)}
          >
            <BackgroundImplementationSuspense>
              <BackgroundImplementation Component={Implementation} rtl={false} />
            </BackgroundImplementationSuspense>
          </div>
        </div>

        <div className="background-slider-divider" aria-hidden="true">
          <span />
        </div>
      </div>
      <label className="sr-only" htmlFor={`${test.id}-split-slider`}>
        Compare original and Banhaten background
      </label>
      <input
        aria-label="Compare original and Banhaten background"
        className="background-slider-input"
        id={`${test.id}-split-slider`}
        max={95}
        min={5}
        onChange={(event) => setSplitPosition(Number(event.currentTarget.value))}
        type="range"
        value={splitPosition}
      />
    </div>
  )
}

function ReferenceFrame({
  alt,
  compact = false,
  frame,
  src,
}: {
  alt: string
  compact?: boolean
  frame: BackgroundFrame
  src: string
}) {
  return (
    <div
      className={cn(
        "background-reference-frame",
        compact && "background-reference-frame--compact"
      )}
      style={getFrameStyle(frame)}
    >
      <img alt={alt} src={src} />
    </div>
  )
}

function ImplementationFrame({
  closeEnough = false,
  compact = false,
  inspection = false,
  test,
  variant = "implementation",
}: {
  closeEnough?: boolean
  compact?: boolean
  inspection?: boolean
  test: BackgroundTest
  variant?: "implementation" | "rtl"
}) {
  const isRtl = variant === "rtl"
  const Implementation =
    isRtl ? test.RtlImplementation || test.Implementation : test.Implementation
  const frameRef = React.useRef<HTMLDivElement>(null)
  const scaleRef = React.useRef<HTMLDivElement>(null)
  const implementationKey = `${test.id}-${variant}`
  const [readyImplementationKey, setReadyImplementationKey] =
    React.useState("")
  const handleImplementationReady = React.useCallback(() => {
    setReadyImplementationKey(implementationKey)
  }, [implementationKey])

  React.useLayoutEffect(() => {
    if (!isRtl || !scaleRef.current) return

    translateBackgroundText(scaleRef.current)
  }, [isRtl, readyImplementationKey, test.id])

  React.useLayoutEffect(() => {
    if (compact || !frameRef.current) return

    const frame = frameRef.current
    const centerFrame = () => centerScrollableFrame(frame)

    centerFrame()

    if (typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver(centerFrame)
    observer.observe(frame)

    if (frame.firstElementChild) {
      observer.observe(frame.firstElementChild)
    }

    return () => observer.disconnect()
  }, [compact, readyImplementationKey, test.id, variant])

  return (
    <div
      className={cn(
        "background-preview-frame",
        compact && "background-preview-frame--compact"
      )}
      data-background-close-enough={closeEnough ? "true" : "false"}
      data-background-direction={isRtl ? "rtl" : "ltr"}
      data-background-inspection={inspection ? "true" : "false"}
      data-background-rtl={isRtl ? "true" : "false"}
      dir={isRtl ? "rtl" : "ltr"}
      ref={frameRef}
      style={getFrameStyle(test.frame)}
    >
      <div
        className="background-preview-scale"
        data-inspection-skip="true"
        dir={isRtl ? "rtl" : "ltr"}
        key={`${test.id}-${variant}`}
        lang={isRtl ? "ar" : "en"}
        ref={scaleRef}
      >
        <div
          className="background-preview-artboard"
          style={getArtboardStyle(test.frame)}
        >
          <BackgroundImplementationSuspense>
            <BackgroundImplementation
              Component={Implementation}
              onReady={handleImplementationReady}
              rtl={isRtl}
            />
          </BackgroundImplementationSuspense>
        </div>
      </div>
    </div>
  )
}

function BackgroundImplementationSuspense({
  children,
}: {
  children: React.ReactNode
}) {
  return <React.Suspense fallback={null}>{children}</React.Suspense>
}

function BackgroundImplementation({
  Component,
  onReady,
  rtl,
}: {
  Component: BackgroundImplementationComponent
  onReady?: () => void
  rtl: boolean
}) {
  React.useLayoutEffect(() => {
    onReady?.()
  }, [onReady])

  return <Component rtl={rtl} />
}

function CloseEnoughDetails({ test }: { test: BackgroundTest }) {
  return (
    <section className="background-close-enough-card">
      <div className="background-close-enough-card__header">
        <div>
          <h3>Close enough replacement map</h3>
          <p>
            This version keeps the visual target, removes the missing-item audit
            treatment, and uses the nearest Banhaten primitives or foundation
            tokens listed below.
          </p>
        </div>
        <BackgroundTabsPreview activeMode="close-enough" />
        <Badge badgeStyle="light" color="blue">
          {test.gaps.length} mapped
        </Badge>
      </div>

      <div className="background-close-enough-list">
        {test.gaps.map((gap) => (
          <CloseEnoughRow gap={gap} key={`${test.id}-${gap.kind}-${gap.label}`} />
        ))}
      </div>
    </section>
  )
}

function BackgroundTabsPreview({
  activeMode,
}: {
  activeMode: BackgroundReviewMode
}) {
  return (
    <div className="background-tabs-preview" aria-label="Comparison tabs preview">
      {reviewModes.map((mode) => (
        <span
          data-active={activeMode === mode.id ? "true" : "false"}
          key={mode.id}
        >
          {mode.label}
        </span>
      ))}
    </div>
  )
}

function CloseEnoughRow({ gap }: { gap: BackgroundGap }) {
  return (
    <article className="background-close-enough-row">
      <div>
        <Badge badgeStyle="light" color={getCloseEnoughBadgeColor(gap.kind)}>
          {gap.kind}
        </Badge>
        <h4>{gap.label}</h4>
      </div>
      <p>{getGapAlternative(gap)}</p>
    </article>
  )
}

function getCloseEnoughBadgeColor(gapKind: GapKind) {
  if (gapKind === "component") return "blue"
  if (gapKind === "layout/composition pattern") return "purple"
  if (gapKind === "token") return "sky"
  return "neutral"
}

export function getFrameStyle(frame: BackgroundFrame) {
  const artboard = getFrameArtboard(frame)

  return {
    "--background-artboard-height": `${artboard.height}px`,
    "--background-artboard-scale": getFrameArtboardScale(frame),
    "--background-artboard-width": `${artboard.width}px`,
    "--background-compact-scale": frame.compactScale ?? 0.58,
    "--background-frame-height": `${frame.height}px`,
    "--background-frame-width": `${frame.width}px`,
    "--background-source-height": `${frame.source.height}px`,
    "--background-source-width": `${frame.source.width}px`,
  } as React.CSSProperties
}

export function getArtboardStyle(frame: BackgroundFrame) {
  const artboard = getFrameArtboard(frame)

  return {
    "--background-frame-height": `${artboard.height}px`,
    "--background-frame-width": `${artboard.width}px`,
  } as React.CSSProperties
}

function getFrameArtboard(frame: BackgroundFrame) {
  return frame.artboard || { width: frame.width, height: frame.height }
}

function getFrameArtboardScale(frame: BackgroundFrame) {
  const artboard = getFrameArtboard(frame)
  const scaleX = frame.width / artboard.width
  const scaleY = frame.height / artboard.height

  return Math.min(scaleX, scaleY)
}

function centerScrollableFrame(frame: HTMLDivElement) {
  const centeredScrollLeft = Math.max(
    0,
    Math.round((frame.scrollWidth - frame.clientWidth) / 2)
  )

  if (centeredScrollLeft === 0) return

  if (frame.dir === "rtl") {
    frame.scrollLeft = -centeredScrollLeft

    if (Math.abs(frame.scrollLeft) < centeredScrollLeft - 1) {
      frame.scrollLeft = centeredScrollLeft
    }

    return
  }

  frame.scrollLeft = centeredScrollLeft
}

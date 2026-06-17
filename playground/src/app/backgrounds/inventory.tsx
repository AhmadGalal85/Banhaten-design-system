import {
  React,
  Badge,
  Button,
  cn,
  type BackgroundGap,
  type BackgroundImplementationComponent,
  type BackgroundTest,
  type GapKind,
} from "./shared"
import { getArtboardStyle, getFrameStyle } from "./comparison"
import { getGapAlternative } from "./gap-alternatives"
import { backgroundTests } from "./registry"

type MissingInventoryEntry = {
  gap: BackgroundGap
  gapIndex: number
  id: string
  kindIndex: number
  reviewedDate: string
  source: string
  test: BackgroundTest
  testIndex: number
}

type MissingPreviewCrop = {
  scale: number
  x: number
  y: number
}

const missingInventoryReviewDate = "June 13, 2026"


export function MissingItemsPage() {
  const entries = React.useMemo(
    () => getMissingInventoryEntries(backgroundTests),
    []
  )
  const [selectedEntryId, setSelectedEntryId] = React.useState(
    entries[0]?.id || ""
  )
  const selectedEntry =
    entries.find((entry) => entry.id === selectedEntryId) || entries[0]
  const trueMissing = entries.filter((entry) => isMissingGap(entry.gap)).length
  const approximations = entries.length - trueMissing

  return (
    <section
      aria-label="Missing design system items"
      className="background-direct-view missing-page scroll-mt-20 pb-8"
      id="missing"
    >
      <header className="background-inventory__header missing-page__header">
        <div>
          <p>Design system test</p>
          <h2>Missing</h2>
        </div>
        <div
          className="background-inventory__summary"
          aria-label={`${entries.length} total marked; ${trueMissing} true missing; ${approximations} approximations`}
        >
          <strong>{entries.length}</strong>
          <span>total marked</span>
          <strong>{trueMissing}</strong>
          <span>true missing</span>
          <strong>{approximations}</strong>
          <span>approximations</span>
        </div>
      </header>

      <div className="missing-layout">
        <aside className="missing-list-card" aria-label="Missing items list">
          <div className="missing-list-card__header">
            <div>
              <h3>Missing items</h3>
              <p>
                Select an item to crop the rendered test around that specific
                red or purple marker.
              </p>
            </div>
            <Badge badgeStyle="light" color="danger">
              {entries.length}
            </Badge>
          </div>

          <div className="missing-list" role="list">
            {entries.map((entry) => (
              <MissingItemRow
                entry={entry}
                key={entry.id}
                onSelect={() => setSelectedEntryId(entry.id)}
                selected={entry.id === selectedEntry?.id}
              />
            ))}
          </div>
        </aside>

        {selectedEntry ? <MissingItemPreview entry={selectedEntry} /> : null}
      </div>
    </section>
  )
}

function MissingItemRow({
  entry,
  onSelect,
  selected,
}: {
  entry: MissingInventoryEntry
  onSelect: () => void
  selected: boolean
}) {
  return (
    <button
      aria-pressed={selected}
      data-gap-id={entry.gap.id}
      data-gap-target-id={getGapTargetId(entry.gap)}
      data-missing-entry-id={entry.id}
      className="missing-list-row"
      data-selected={selected ? "true" : "false"}
      onClick={onSelect}
      type="button"
    >
      <span className="missing-list-row__index">
        {entry.testIndex + 1}.{entry.gapIndex + 1}
      </span>
      <span className="missing-list-row__content">
        <span>{entry.gap.label}</span>
        <small>{entry.test.title}</small>
      </span>
      <Badge badgeStyle="light" color={isMissingGap(entry.gap) ? "danger" : "purple"}>
        {entry.gap.kind}
      </Badge>
    </button>
  )
}

function MissingItemPreview({ entry }: { entry: MissingInventoryEntry }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [crop, setCrop] = React.useState<MissingPreviewCrop | null>(null)
  const [readyEntryId, setReadyEntryId] = React.useState("")
  const Implementation = entry.test.Implementation
  const handleImplementationReady = React.useCallback(() => {
    setReadyEntryId(entry.id)
  }, [entry.id])

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    const viewport = viewportRef.current
    if (!stage || !viewport) return

    let frameId = 0

    const measureCrop = () => {
      const target = getVisiblePreviewTarget(getMissingPreviewTarget(stage, entry))
      const previousTransform = stage.style.transform

      stage.style.transform = "none"

      const stageRect = stage.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const viewportRect = viewport.getBoundingClientRect()

      stage.style.transform = previousTransform

      if (
        stageRect.width === 0 ||
        stageRect.height === 0 ||
        viewportRect.width === 0 ||
        viewportRect.height === 0
      ) {
        return
      }

      stage
        .querySelectorAll("[data-missing-preview-target]")
        .forEach((element) =>
          element.removeAttribute("data-missing-preview-target")
        )
      target.setAttribute("data-missing-preview-target", "true")

      const stageWidth = entry.test.frame.width
      const stageHeight = entry.test.frame.height
      const targetWidth = Math.max(1, targetRect.width)
      const targetHeight = Math.max(1, targetRect.height)
      const targetCenterX = targetRect.left - stageRect.left + targetWidth / 2
      const targetCenterY = targetRect.top - stageRect.top + targetHeight / 2
      const desiredWidth = Math.min(
        stageWidth,
        Math.max(targetWidth + 96, Math.min(430, stageWidth))
      )
      const desiredHeight = Math.min(
        stageHeight,
        Math.max(targetHeight + 96, Math.min(250, stageHeight))
      )
      const scale = clamp(
        Math.min(viewportRect.width / desiredWidth, viewportRect.height / desiredHeight),
        0.18,
        1.6
      )
      const visibleWidth = Math.min(stageWidth, viewportRect.width / scale)
      const visibleHeight = Math.min(stageHeight, viewportRect.height / scale)
      const maxX = Math.max(0, stageWidth - visibleWidth)
      const maxY = Math.max(0, stageHeight - visibleHeight)
      const x = clamp(targetCenterX - visibleWidth / 2, 0, maxX)
      const y = clamp(targetCenterY - visibleHeight / 2, 0, maxY)

      setCrop({ scale, x, y })
    }

    frameId = window.requestAnimationFrame(measureCrop)

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measureCrop)
    resizeObserver?.observe(viewport)

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver?.disconnect()
      stage
        .querySelectorAll("[data-missing-preview-target]")
        .forEach((element) =>
          element.removeAttribute("data-missing-preview-target")
        )
    }
  }, [entry, readyEntryId])

  return (
    <section className="missing-preview-card" aria-label="Missing item preview">
      <header className="missing-preview-card__header">
        <div>
          <p>{entry.test.title}</p>
          <h3>{entry.gap.label}</h3>
        </div>
        <Badge badgeStyle="light" color={isMissingGap(entry.gap) ? "danger" : "purple"}>
          {entry.gap.kind}
        </Badge>
      </header>

      <div
        className="missing-preview-viewport"
        ref={viewportRef}
        style={getFrameStyle(entry.test.frame)}
      >
        <div
          className="missing-preview-stage"
          key={entry.id}
          ref={stageRef}
          style={
            {
              ...getFrameStyle(entry.test.frame),
              transform: crop
                ? `translate3d(${-crop.x * crop.scale}px, ${-crop.y * crop.scale}px, 0) scale(${crop.scale})`
                : "none",
            } as React.CSSProperties
          }
        >
          <div
            className="background-preview-artboard"
            style={getArtboardStyle(entry.test.frame)}
          >
            <React.Suspense fallback={null}>
              <BackgroundImplementation
                Component={Implementation}
                onReady={handleImplementationReady}
                rtl={false}
              />
            </React.Suspense>
          </div>
        </div>
        <span className="missing-preview-viewport__label">
          Cropped marked item
        </span>
      </div>

      <div className="missing-preview-details">
        <div>
          <span>What is missing</span>
          <p>{entry.gap.detail}</p>
        </div>
        <div>
          <span>Alternative / closest look</span>
          <p>{getGapAlternative(entry.gap)}</p>
        </div>
        <dl>
          <div>
            <dt>Reviewed</dt>
            <dd>{entry.reviewedDate}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>{entry.source}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function BackgroundImplementation({
  Component,
  onReady,
  rtl,
}: {
  Component: BackgroundImplementationComponent
  onReady: () => void
  rtl: boolean
}) {
  React.useLayoutEffect(() => {
    onReady()
  }, [onReady])

  return <Component rtl={rtl} />
}

const missingPreviewMarkerSelector =
  "[data-gap-id], [data-gap], .crm-missing, .dashboard-missing, .shipment-missing"

function getMissingInventoryEntries(tests: BackgroundTest[]) {
  return tests.flatMap((test, testIndex) => {
    const kindCounts: Partial<Record<GapKind, number>> = {}

    return test.gaps.map((gap, gapIndex) => {
      const kindIndex = kindCounts[gap.kind] ?? 0
      kindCounts[gap.kind] = kindIndex + 1

      return {
        gap,
        gapIndex,
        id: `${test.id}-${gap.id}`,
        kindIndex,
        reviewedDate: missingInventoryReviewDate,
        source: test.referenceImage,
        test,
        testIndex,
      }
    })
  })
}

function getMissingPreviewTarget(stage: HTMLElement, entry: MissingInventoryEntry) {
  const selectedTarget = stage.querySelector<HTMLElement>(
    `[data-gap-id="${getGapTargetId(entry.gap)}"]`
  )
  if (selectedTarget) return selectedTarget

  const markers = Array.from(
    stage.querySelectorAll<HTMLElement>(missingPreviewMarkerSelector)
  )
  const sameKindMarkers = markers.filter(
    (marker) => getMarkerGapKind(marker) === entry.gap.kind
  )

  return (
    sameKindMarkers[entry.kindIndex] ||
    sameKindMarkers[0] ||
    markers[entry.gapIndex] ||
    markers[0] ||
    stage
  )
}

function getGapTargetId(gap: BackgroundGap) {
  return gap.targetId || gap.id
}

function getVisiblePreviewTarget(target: HTMLElement) {
  const targetRect = target.getBoundingClientRect()
  if (targetRect.width > 1 && targetRect.height > 1) return target

  const visibleChild = Array.from(target.querySelectorAll<HTMLElement>("*")).find(
    (element) => {
      const rect = element.getBoundingClientRect()
      return rect.width > 1 && rect.height > 1
    }
  )

  return visibleChild || target
}

function getMarkerGapKind(element: HTMLElement) {
  return normalizeGapKind(element.getAttribute("data-gap"))
}

function normalizeGapKind(value: string | null): GapKind | null {
  if (value === "layout") return "layout/composition pattern"
  if (value === "layout/composition pattern") return value
  if (value === "component") return value
  if (value === "icon asset") return value
  if (value === "image asset") return value
  if (value === "token") return value

  return null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function BackgroundMissingInventory({ tests }: { tests: BackgroundTest[] }) {
  const testsWithMarked = tests
    .map((test) => ({
      markedGaps: test.gaps,
      test,
    }))
    .filter(({ markedGaps }) => markedGaps.length > 0)
  const totalMarked = testsWithMarked.reduce(
    (total, { markedGaps }) => total + markedGaps.length,
    0
  )
  const trueMissing = tests.reduce(
    (total, test) => total + test.gaps.filter(isMissingGap).length,
    0
  )
  const approximations = totalMarked - trueMissing

  return (
    <div className="background-inventory">
      <header className="background-inventory__header">
        <div>
          <p>Design system test</p>
          <h2>Missing Items</h2>
        </div>
        <div
          className="background-inventory__summary"
          aria-label={`${totalMarked} total marked; ${trueMissing} true missing; ${approximations} approximations`}
        >
          <strong>{totalMarked}</strong>
          <span>total marked</span>
          <strong>{trueMissing}</strong>
          <span>true missing</span>
          <strong>{approximations}</strong>
          <span>approximations</span>
        </div>
      </header>

      <p className="background-inventory__intro">
        Every marked fallback from the background tests is listed below. Red marks
        true missing reusable items, while purple marks close local compositions
        made from existing Banhaten primitives. The alternative column records the
        closest component, foundation primitive, token, or asset placeholder that
        can recreate the look today.
      </p>

      <div className="background-inventory__sections">
        {testsWithMarked.map(({ markedGaps, test }) => (
          <section className="background-inventory-section" key={test.id}>
            <header className="background-inventory-section__header">
              <div>
                <h3>{test.title}</h3>
                <p>{test.description}</p>
              </div>
              <Badge badgeStyle="light" color="purple">
                {markedGaps.length} marked
              </Badge>
            </header>

            <div className="background-gap-list background-gap-list--inventory">
              {markedGaps.map((gap) => (
                <GapRow gap={gap} key={`${test.id}-${gap.kind}-${gap.label}`} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export function GapDetails({
  gaps,
  title = "What The Red Means",
}: {
  gaps: readonly BackgroundGap[]
  title?: string
}) {
  if (gaps.length === 0) return null

  return (
    <section className="background-gap-card">
      <div className="background-gap-card__header">
        <h3>{title}</h3>
        <p>
          Red marks a true missing reusable item. Purple marks a local composition
          that gets close with existing Banhaten primitives. Each item names
          whether the design system is missing a component, icon asset, image
          asset, token, or layout/composition pattern.
        </p>
      </div>

      <div className="background-gap-list">
        {gaps.map((gap) => (
          <GapRow gap={gap} key={`${gap.kind}-${gap.label}`} />
        ))}
      </div>
    </section>
  )
}

function GapRow({ gap }: { gap: BackgroundGap }) {
  return (
    <article className="background-gap-row">
      <Badge badgeStyle="light" color={isMissingGap(gap) ? "danger" : "purple"}>
        {gap.kind}
      </Badge>
      <div>
        <h4>{gap.label}</h4>
        <p>{gap.detail}</p>
        <div className="background-gap-row__alternative">
          <span>Alternative / closest look</span>
          <p>{getGapAlternative(gap)}</p>
        </div>
      </div>
    </article>
  )
}

function isMissingGap(gap: BackgroundGap) {
  if (gap.severity) return gap.severity === "missing"

  return (
    gap.kind === "component" || gap.kind === "layout/composition pattern"
  )
}

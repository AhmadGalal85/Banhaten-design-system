import {
  React,
  ButtonGroup,
  ButtonGroupItem,
  type BackgroundReviewMode,
} from "./shared"
import { BackgroundComparison } from "./comparison"
import { BackgroundMissingInventory, GapDetails } from "./inventory"
import { backgroundTests } from "./registry"
import { reviewModes } from "./review-modes"

export function BackgroundsPage({
  activeBackgroundId,
}: {
  activeBackgroundId?: string
}) {
  const [reviewMode, setReviewMode] =
    React.useState<BackgroundReviewMode>("implementation")
  const isInventoryView = !activeBackgroundId
  const selectedTest =
    backgroundTests.find((test) => test.id === activeBackgroundId) ||
    backgroundTests[0]

  if (isInventoryView) {
    return (
      <section
        aria-label="Design system missing inventory"
        className="background-direct-view scroll-mt-20 pb-8"
        id="backgrounds"
      >
        <BackgroundMissingInventory tests={backgroundTests} />
      </section>
    )
  }

  return (
    <section
      aria-label={selectedTest.title}
      className="background-direct-view scroll-mt-20 pb-8"
      id={selectedTest.href.replace(/^#/, "")}
    >
      <h2 className="sr-only">{selectedTest.title}</h2>
      <div className="background-review-main">
        <div className="background-review-toolbar">
          <ButtonGroup
            aria-label="Background comparison mode"
            className="background-review-toggle"
            size="sm"
          >
            {reviewModes.map((mode) => (
              <ButtonGroupItem
                aria-pressed={reviewMode === mode.id}
                className="background-review-toggle__item"
                key={mode.id}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setReviewMode(mode.id)}
              >
                {mode.label}
              </ButtonGroupItem>
            ))}
          </ButtonGroup>
        </div>

        <BackgroundComparison
          key={`${selectedTest.id}-${reviewMode}`}
          mode={reviewMode}
          test={selectedTest}
        />

        <GapDetails gaps={selectedTest.gaps} title={selectedTest.gapPanelTitle} />
      </div>
    </section>
  )
}

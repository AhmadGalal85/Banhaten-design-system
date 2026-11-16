import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlLabel,
} from "@/components/ui/segmented-control"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSection,
  ToolbarText,
} from "@/components/ui/toolbar"

export function ResultsToolbarDemo() {
  return (
    <Toolbar
      aria-label="Al-Fellal Bookshop results"
      data-recipe="results-toolbar"
      layout="split"
      wrap
    >
      <ToolbarText density="default">
        <strong>2,140</strong>&nbsp;books · keep scrolling to browse all
      </ToolbarText>

      <ToolbarSection align="end" wrap>
        <SegmentedControl
          aria-label="Cards per row"
          defaultValue="4"
          density="default"
        >
          <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
          {[3, 4, 5, 6].map((count) => (
            <SegmentedControlItem key={count} value={String(count)}>
              {count}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <ToolbarButton density="default" variant="outline">
          Select
        </ToolbarButton>
      </ToolbarSection>
    </Toolbar>
  )
}

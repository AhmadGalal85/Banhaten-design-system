import { ChevronRightIcon, FileTextIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

export function ItemDemo() {
  return (
    <ItemGroup aria-label="Recent documents">
      <Item role="listitem" variant="outline">
        <ItemMedia>
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Launch checklist</ItemTitle>
          <ItemDescription>Updated five minutes ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button aria-label="Open Launch checklist" size="icon" variant="ghost">
            <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
          </Button>
        </ItemActions>
      </Item>
      <ItemSeparator />
      <div dir="rtl">
        <Item role="listitem" variant="muted">
          <ItemMedia>
            <FileTextIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{"\u062e\u0637\u0629 \u0627\u0644\u0625\u0637\u0644\u0627\u0642"}</ItemTitle>
            <ItemDescription>{"\u062a\u0645 \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0645\u0646\u0630 \u062e\u0645\u0633 \u062f\u0642\u0627\u0626\u0642"}</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    </ItemGroup>
  )
}

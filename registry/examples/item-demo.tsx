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
            <ItemTitle>{"خطة الإطلاق"}</ItemTitle>
            <ItemDescription>{"تم التحديث منذ خمس دقائق"}</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    </ItemGroup>
  )
}

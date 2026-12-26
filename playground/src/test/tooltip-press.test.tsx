import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// The tooltip is placed against its trigger. A button that shrinks while it is pressed drags the tooltip along.
test("a button with a tooltip keeps its size while it is pressed", () => {
  render(
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Copy tracking link</Button>
        </TooltipTrigger>
        <TooltipContent>Copy tracking link</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )

  expect(screen.getByRole("button")).toHaveAttribute("data-press", "still")
})

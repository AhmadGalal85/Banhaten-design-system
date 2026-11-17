import * as React from "react"

import { Button } from "@/components/ui/button"
import { RollingCount } from "@/components/ui/rolling-count"

const total = 5

export function RollingCountDemo() {
  const [done, setDone] = React.useState(2)

  return (
    <div className="grid justify-items-start gap-[var(--bh-space-xl-12)]">
      <p className="m-0 text-[length:var(--bh-text-body-md-medium-font-size)] font-[var(--bh-text-body-md-medium-font-weight)] leading-[var(--bh-text-body-md-medium-line-height)] text-[var(--bh-content-default)]">
        <RollingCount
          aria-label={`${done} of ${total} tasks done`}
          value={`${done}/${total}`}
        />
      </p>

      <div className="flex gap-[var(--bh-space-md-8)]">
        <Button
          disabled={done === 0}
          onClick={() => setDone((value) => Math.max(0, value - 1))}
          size="md"
          variant="soft"
        >
          Undo
        </Button>
        <Button
          disabled={done === total}
          onClick={() => setDone((value) => Math.min(total, value + 1))}
          size="md"
        >
          Complete a task
        </Button>
      </div>
    </div>
  )
}

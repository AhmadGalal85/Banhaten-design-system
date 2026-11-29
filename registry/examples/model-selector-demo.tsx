import * as React from "react"

import { MenuItem } from "@/components/ui/menu"
import { ModelSelector, type ModelSelectorModel } from "@/components/ui/model-selector"

const models: ModelSelectorModel[] = [
  { hint: "Fastest", id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", id: "atlas-2-pro", name: "Atlas 2 Pro" },
]

export function ModelSelectorDemo() {
  const [model, setModel] = React.useState("atlas-2")

  return (
    <ModelSelector models={models} onValueChange={setModel} side="bottom" value={model}>
      {/* Integration seam: open your full model list from here. */}
      <MenuItem>More models</MenuItem>
    </ModelSelector>
  )
}

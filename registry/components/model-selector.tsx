"use client"

import * as React from "react"

import {
  Menu,
  MenuContent,
  MenuItemIcon,
  MenuItemMeta,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import { ToolButton } from "@/components/ui/tool-button"
import { useControllableState } from "@/hooks/use-controllable-state"

import "./model-selector.css"

type ModelSelectorModel = {
  disabled?: boolean
  /** One or two words at the end of the row, such as "Fastest". */
  hint?: React.ReactNode
  icon?: React.ReactNode
  id: string
  name: string
}

type ModelSelectorProps = Omit<
  React.ComponentProps<typeof ToolButton>,
  "children" | "chevron" | "defaultValue" | "onPressedChange" | "pressed" | "value"
> & {
  /** Where the menu lines up with the trigger. */
  align?: "start" | "center" | "end"
  /** Extra menu items under the list, after a separator, such as "More models". */
  children?: React.ReactNode
  defaultValue?: string
  /** Label above the list. It also opens the trigger's accessible name. */
  label?: string
  models: readonly ModelSelectorModel[]
  onValueChange?: (id: string) => void
  /** Side of the trigger the menu opens on. */
  side?: "top" | "right" | "bottom" | "left"
  value?: string
}

/**
 * A compact trigger that names the model in use and opens a short list of
 * models, each with a hint and a check on the chosen one. It sits in the
 * toolbar of Agent Input and works on its own.
 */
const ModelSelector = React.forwardRef<HTMLButtonElement, ModelSelectorProps>(
  function ModelSelector(
    {
      align = "end",
      children,
      defaultValue,
      label = "Model",
      models,
      onValueChange,
      side = "top",
      value: controlledValue,
      ...props
    },
    ref
  ) {
    const [selectedId, setSelectedId] = useControllableState({
      defaultValue: defaultValue ?? "",
      onChange: onValueChange,
      value: controlledValue,
    })
    // An empty id means nothing is picked yet: fall back to the first model at
    // read time, so a list that arrives after mount still shows a selection.
    const selected = models.find((model) => model.id === selectedId) ?? models[0]

    return (
      <Menu>
        <MenuTrigger asChild>
          <ToolButton
            aria-label={selected ? `${label}: ${selected.name}` : label}
            chevron
            data-model-selector="true"
            icon={selected?.icon}
            ref={ref}
            {...props}
          >
            {selected?.name ?? label}
          </ToolButton>
        </MenuTrigger>
        <MenuContent align={align} data-model-selector-menu="true" side={side}>
          <MenuLabel label={label} />
          <MenuRadioGroup onValueChange={setSelectedId} value={selected?.id}>
            {models.map((model) => (
              <MenuRadioItem disabled={model.disabled} key={model.id} value={model.id}>
                {model.icon ? <MenuItemIcon>{model.icon}</MenuItemIcon> : null}
                {model.name}
                {model.hint ? <MenuItemMeta>{model.hint}</MenuItemMeta> : null}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
          {children ? (
            <>
              <MenuSeparator />
              {children}
            </>
          ) : null}
        </MenuContent>
      </Menu>
    )
  }
)

export { ModelSelector }
export type { ModelSelectorModel, ModelSelectorProps }

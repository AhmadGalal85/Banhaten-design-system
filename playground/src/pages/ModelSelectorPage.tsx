import * as React from "react"
import {
  Bolt as BoltIcon,
  Neurology as NeurologyIcon,
  Speed as SpeedIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { MenuItem } from "@/components/ui/menu"
import { ModelSelector, type ModelSelectorModel } from "@/components/ui/model-selector"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const models: ModelSelectorModel[] = [
  { hint: "Fastest", id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", id: "atlas-2-pro", name: "Atlas 2 Pro" },
]

const iconModels: ModelSelectorModel[] = [
  { hint: "Fastest", icon: <SpeedIcon />, id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", icon: <BoltIcon />, id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", icon: <NeurologyIcon />, id: "atlas-2-pro", name: "Atlas 2 Pro" },
]

const arabicModels: ModelSelectorModel[] = [
  { hint: "الأسرع", id: "atlas-2-mini", name: "أطلس 2 ميني" },
  { hint: "يومي", id: "atlas-2", name: "أطلس 2" },
  { hint: "الأذكى", id: "atlas-2-pro", name: "أطلس 2 برو" },
]

const modelsSource = `const models: ModelSelectorModel[] = [
  { hint: "Fastest", id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", id: "atlas-2-pro", name: "Atlas 2 Pro" },
]`

const baseCode = `${modelsSource}

const [model, setModel] = React.useState("atlas-2")

return (
  <ModelSelector models={models} onValueChange={setModel} side="bottom" value={model}>
    <MenuItem>More models</MenuItem>
  </ModelSelector>
)`

function BaseExample() {
  const [model, setModel] = React.useState("atlas-2")

  return (
    <ModelSelector models={models} onValueChange={setModel} side="bottom" value={model}>
      <MenuItem>More models</MenuItem>
    </ModelSelector>
  )
}

export function ModelSelectorPage() {
  return (
    <ComponentDocPage
      componentId="model-selector"
      title="Model Selector"
      description="A compact trigger that names the model in use and opens a short list to pick another."
      base={{ children: <BaseExample />, code: baseCode }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "uncontrolled",
    title: "Uncontrolled",
    code: `${modelsSource}

<ModelSelector defaultValue="atlas-2-pro" models={models} side="bottom" />`,
    children: <ModelSelector defaultValue="atlas-2-pro" models={models} side="bottom" />,
  },
  {
    id: "icons",
    title: "With icons",
    code: `const models: ModelSelectorModel[] = [
  { hint: "Fastest", icon: <SpeedIcon />, id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", icon: <BoltIcon />, id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", icon: <NeurologyIcon />, id: "atlas-2-pro", name: "Atlas 2 Pro" },
]

<ModelSelector defaultValue="atlas-2" models={models} side="bottom" />`,
    children: <ModelSelector defaultValue="atlas-2" models={iconModels} side="bottom" />,
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `${modelsSource}

<ModelSelector disabled models={models} />`,
    children: <ModelSelector disabled models={models} />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const models: ModelSelectorModel[] = [
  { hint: "الأسرع", id: "atlas-2-mini", name: "أطلس 2 ميني" },
  { hint: "يومي", id: "atlas-2", name: "أطلس 2" },
  { hint: "الأذكى", id: "atlas-2-pro", name: "أطلس 2 برو" },
]

<div dir="rtl">
  <ModelSelector defaultValue="atlas-2" label="النموذج" models={models} side="bottom" />
</div>`,
    children: (
      <div dir="rtl">
        <ModelSelector defaultValue="atlas-2" label="النموذج" models={arabicModels} side="bottom" />
      </div>
    ),
  },
]

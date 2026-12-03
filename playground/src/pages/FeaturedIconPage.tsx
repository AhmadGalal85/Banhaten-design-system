import {
  CheckCircle as CheckCircleIcon,
  CloudUpload as CloudUploadIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  RocketLaunch as RocketLaunchIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { FeaturedIcon } from "@/components/ui/featured-icon"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const row = "flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]"

const baseCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <FeaturedIcon color="brand" size="lg" variant="circle-light">
    <RocketLaunchIcon />
  </FeaturedIcon>
  <FeaturedIcon color="brand" size="lg" variant="square-white">
    <RocketLaunchIcon />
  </FeaturedIcon>
  <FeaturedIcon color="brand" size="lg" variant="solid-circle">
    <RocketLaunchIcon />
  </FeaturedIcon>
  <FeaturedIcon color="brand" size="lg" variant="solid-square">
    <RocketLaunchIcon />
  </FeaturedIcon>
</div>`

export function FeaturedIconPage() {
  return (
    <ComponentDocPage
      componentId="featured-icon"
      title="Featured Icon"
      description="An icon on a tinted tile that marks the subject of a card, step, notice or empty state."
      base={{
        children: (
          <div className={row}>
            <FeaturedIcon color="brand" size="lg" variant="circle-light">
              <RocketLaunchIcon />
            </FeaturedIcon>
            <FeaturedIcon color="brand" size="lg" variant="square-white">
              <RocketLaunchIcon />
            </FeaturedIcon>
            <FeaturedIcon color="brand" size="lg" variant="solid-circle">
              <RocketLaunchIcon />
            </FeaturedIcon>
            <FeaturedIcon color="brand" size="lg" variant="solid-square">
              <RocketLaunchIcon />
            </FeaturedIcon>
          </div>
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "colors",
    title: "Colors",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <FeaturedIcon><CloudUploadIcon /></FeaturedIcon>
  <FeaturedIcon color="brand"><RocketLaunchIcon /></FeaturedIcon>
  <FeaturedIcon color="success"><CheckCircleIcon /></FeaturedIcon>
  <FeaturedIcon color="info"><InfoIcon /></FeaturedIcon>
  <FeaturedIcon color="warning"><WarningIcon /></FeaturedIcon>
  <FeaturedIcon color="danger"><ErrorIcon /></FeaturedIcon>
</div>`,
    children: (
      <div className={row}>
        <FeaturedIcon>
          <CloudUploadIcon />
        </FeaturedIcon>
        <FeaturedIcon color="brand">
          <RocketLaunchIcon />
        </FeaturedIcon>
        <FeaturedIcon color="success">
          <CheckCircleIcon />
        </FeaturedIcon>
        <FeaturedIcon color="info">
          <InfoIcon />
        </FeaturedIcon>
        <FeaturedIcon color="warning">
          <WarningIcon />
        </FeaturedIcon>
        <FeaturedIcon color="danger">
          <ErrorIcon />
        </FeaturedIcon>
      </div>
    ),
  },
  {
    id: "solid",
    title: "Solid",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <FeaturedIcon color="success" variant="solid-circle"><CheckCircleIcon /></FeaturedIcon>
  <FeaturedIcon color="info" variant="solid-circle"><InfoIcon /></FeaturedIcon>
  <FeaturedIcon color="warning" variant="solid-square"><WarningIcon /></FeaturedIcon>
  <FeaturedIcon color="danger" variant="solid-square"><ErrorIcon /></FeaturedIcon>
</div>`,
    children: (
      <div className={row}>
        <FeaturedIcon color="success" variant="solid-circle">
          <CheckCircleIcon />
        </FeaturedIcon>
        <FeaturedIcon color="info" variant="solid-circle">
          <InfoIcon />
        </FeaturedIcon>
        <FeaturedIcon color="warning" variant="solid-square">
          <WarningIcon />
        </FeaturedIcon>
        <FeaturedIcon color="danger" variant="solid-square">
          <ErrorIcon />
        </FeaturedIcon>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <FeaturedIcon color="brand" size="sm" variant="square-white"><CloudUploadIcon /></FeaturedIcon>
  <FeaturedIcon color="brand" size="lg" variant="square-white"><CloudUploadIcon /></FeaturedIcon>
  <FeaturedIcon color="brand" size="xl" variant="square-white"><CloudUploadIcon /></FeaturedIcon>
</div>`,
    children: (
      <div className={row}>
        <FeaturedIcon color="brand" size="sm" variant="square-white">
          <CloudUploadIcon />
        </FeaturedIcon>
        <FeaturedIcon color="brand" size="lg" variant="square-white">
          <CloudUploadIcon />
        </FeaturedIcon>
        <FeaturedIcon color="brand" size="xl" variant="square-white">
          <CloudUploadIcon />
        </FeaturedIcon>
      </div>
    ),
  },
  {
    id: "labelled",
    title: "With a name",
    description: "Name the icon only when no text beside it says the same thing.",
    code: `<FeaturedIcon aria-label="Upload failed" color="danger" size="lg">
  <ErrorIcon />
</FeaturedIcon>`,
    children: (
      <FeaturedIcon aria-label="Upload failed" color="danger" size="lg">
        <ErrorIcon />
      </FeaturedIcon>
    ),
  },
]

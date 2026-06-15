import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  FileUpload,
  type FileUploadDropzoneState,
  type FileUploadFile,
  type FileUploadSize,
  type FileUploadVariant,
} from "@/banban-components/FileUpload"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { DemoCard } from "./shared"

type FileSet = "empty" | "uploaded" | "progress" | "queue"

const uploadFiles: FileUploadFile[] = [
  {
    id: "uploaded-a",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    versionLabel: "v1.2.2",
    status: "uploaded",
  },
  {
    id: "uploaded-b",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    versionLabel: "v1.2.2",
    status: "uploaded",
  },
  {
    id: "uploading",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    versionLabel: "v1.2.2",
    status: "uploading",
  },
  {
    id: "error",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    versionLabel: "v1.2.2",
    status: "error",
    errorLabel: "Upload failed",
  },
]

const progressFiles: FileUploadFile[] = [
  {
    id: "progress",
    name: "file-name.pdf",
    progress: 40,
    sizeLabel: "32 KB",
    status: "uploading-progress",
  },
]

const smallUploadFiles: FileUploadFile[] = uploadFiles.map((file) => ({
  ...file,
  sizeLabel: "32 KB",
  versionLabel: undefined,
}))

const fileSizes: FileUploadSize[] = ["lg", "sm"]
const fileSets: FileSet[] = ["empty", "uploaded", "progress", "queue"]
const dropzoneVariants: FileUploadVariant[] = ["default", "button"]
const dropzoneStates: FileUploadDropzoneState[] = ["default", "hover"]

function getFileUploadDemoCopy(rtl: boolean) {
  return rtl
    ? {
        browseLabel: "\u0627\u0646\u0642\u0631 \u0644\u0644\u062a\u0635\u0641\u062d",
        cancelLabel: "\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u062a\u062d\u0645\u064a\u0644",
        helperText:
          "\u0645\u0644\u0641\u0627\u062a \u063a\u064a\u0631 \u0645\u062d\u062f\u0648\u062f\u0629\u060c \u0627\u0644\u062d\u062f \u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a 5 \u062c\u064a\u062c\u0627\u0628\u0627\u064a\u062a",
        moreLabel: "\u0625\u062c\u0631\u0627\u0621\u0627\u062a \u0623\u0643\u062b\u0631",
        prompt:
          "\u0642\u0645 \u0628\u0625\u0633\u0642\u0627\u0637 \u0645\u0644\u0641\u0627\u062a\u0643 \u0647\u0646\u0627\u060c \u0623\u0648",
        removeLabel: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0645\u0644\u0641",
        retryLabel:
          "\u0632\u0631 \u0627\u0644\u0631\u0627\u0628\u0637",
        title:
          "\u0642\u0645 \u0628\u0633\u062d\u0628 \u0648\u0625\u0633\u0642\u0627\u0637 \u0645\u0644\u0641\u0627\u062a\u0643",
      }
    : {}
}

function getRtlFiles(files: FileUploadFile[]) {
  return files.map((file) => ({
    ...file,
    errorLabel:
      file.status === "error"
        ? "\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644"
        : file.errorLabel,
    name: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0644\u0641.pdf",
    uploadedLabel:
      file.status === "uploaded"
        ? "\u062a\u0645 \u0627\u0644\u062a\u062d\u0645\u064a\u0644"
        : file.uploadedLabel,
    uploadLabel:
      file.status === "uploading"
        ? "\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644..."
        : file.uploadLabel,
  }))
}

export function FileUploadPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <FileUploadInspector />

      <section>
        <SectionHeader
          title="File Upload Matrix"
          description="Large and small upload zones with queued files, disabled states, and RTL mirroring."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <DemoCard title="Large queue">
            <FileUpload {...getFileUploadDemoCopy(false)} files={uploadFiles} multiple />
          </DemoCard>
          <DemoCard title="Small queue">
            <FileUpload {...getFileUploadDemoCopy(false)} files={smallUploadFiles} size="sm" />
          </DemoCard>
          <DemoCard title="Progress row">
            <FileUpload {...getFileUploadDemoCopy(false)} files={progressFiles} />
          </DemoCard>
          <DemoCard title="Hover upload">
            <FileUpload {...getFileUploadDemoCopy(false)} dropzoneState="hover" files={[]} />
          </DemoCard>
          <DemoCard title="Title + button">
            <FileUpload {...getFileUploadDemoCopy(false)} files={[]} variant="button" />
          </DemoCard>
          <DemoCard title="Empty disabled">
            <FileUpload
              {...getFileUploadDemoCopy(false)}
              disabled
              files={[]}
            />
          </DemoCard>
          <DemoCard title="RTL queue">
            <FileUpload
              {...getFileUploadDemoCopy(true)}
              dir="rtl"
              files={getRtlFiles(uploadFiles)}
              multiple
            />
          </DemoCard>
        </div>
      </section>
    </div>
  )
}

function FileUploadInspector() {
  const [size, setSize] = React.useState<FileUploadSize>("lg")
  const [fileSet, setFileSet] = React.useState<FileSet>("queue")
  const [variant, setVariant] = React.useState<FileUploadVariant>("default")
  const [dropzoneState, setDropzoneState] = React.useState<FileUploadDropzoneState>("default")
  const [multiple, setMultiple] = React.useState(true)
  const [disabled, setDisabled] = React.useState(false)
  const [rtl, setRtl] = React.useState(false)
  const [zoom, setZoom] = React.useState(1)
  const files =
    fileSet === "empty"
      ? []
      : fileSet === "uploaded"
        ? uploadFiles.slice(0, 1)
        : fileSet === "progress"
          ? progressFiles
        : uploadFiles
  const stageHeight =
    files.length === 0
      ? variant === "button"
        ? 340
        : 260
      : size === "sm"
        ? 560
        : 680

  return (
    <ComponentInspector
      id="file-upload-inspector"
      description="Inspect one File Upload with size, file queue, disabled, multi-file, and direction controls."
      canvasTitle="File Upload Canvas"
      canvasSummary={`${size} / ${variant} / ${dropzoneState} / ${fileSet} / ${rtl ? "RTL" : "LTR"} / ${disabled ? "disabled" : "enabled"}`}
      selectedNode="File Upload"
      controls={
        <>
          <ControlGroup label="Size">
            {fileSizes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={size === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Files">
            {fileSets.map((item) => (
              <Button
                key={item}
                type="button"
                variant={fileSet === item ? "default" : "outline"}
                size="sm"
                onClick={() => setFileSet(item)}
              >
              {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Dropzone">
            {dropzoneVariants.map((item) => (
              <Button
                key={item}
                type="button"
                variant={variant === item ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item)}
              >
                {item}
              </Button>
            ))}
            {dropzoneStates.map((item) => (
              <Button
                key={item}
                type="button"
                variant={dropzoneState === item ? "default" : "outline"}
                size="sm"
                onClick={() => setDropzoneState(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Options">
            <Button
              type="button"
              variant={multiple ? "default" : "outline"}
              size="sm"
              onClick={() => setMultiple((value) => !value)}
            >
              Multiple
            </Button>
            <Button
              type="button"
              variant={disabled ? "default" : "outline"}
              size="sm"
              onClick={() => setDisabled((value) => !value)}
            >
              Disabled
            </Button>
            <Button
              type="button"
              variant={rtl ? "default" : "outline"}
              size="sm"
              onClick={() => setRtl((value) => !value)}
            >
              RTL
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.75} max={2} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Size", size],
                ["Variant", variant],
                ["Dropzone state", dropzoneState],
                ["Files", fileSet],
                ["Multiple", multiple ? "true" : "false"],
                ["Disabled", disabled ? "true" : "false"],
                ["Direction", rtl ? "RTL" : "LTR"],
              ]}
            />
          </PropertySection>
          <PropertySection title="States">
            <InspectorPropertyRows
              rows={[
                ["Uploaded", "Check status"],
                ["Uploading", "Spinner + close"],
                ["Progress", "Bar + percent"],
                ["Error", "Danger border + retry"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={640} baseHeight={stageHeight} direction={rtl ? "rtl" : "ltr"}>
        <div className="w-[560px]">
          <FileUpload
            {...getFileUploadDemoCopy(rtl)}
            dir={rtl ? "rtl" : "ltr"}
            disabled={disabled}
            dropzoneState={dropzoneState}
            files={rtl ? getRtlFiles(files) : files}
            multiple={multiple}
            size={size}
            variant={variant}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}

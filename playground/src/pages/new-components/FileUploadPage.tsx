import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  FileUpload,
  type FileUploadFile,
  type FileUploadSize,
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

type FileSet = "empty" | "single" | "queue"

const uploadFiles: FileUploadFile[] = [
  {
    id: "tokens",
    name: "semantic-tokens.json",
    sizeLabel: "4 MB",
    versionLabel: "v3.0",
    status: "uploaded",
  },
  {
    id: "components",
    name: "component-inventory.csv",
    sizeLabel: "18 MB",
    versionLabel: "v2.4",
    status: "uploading",
  },
  {
    id: "icons",
    name: "icons-shortlist.pdf",
    sizeLabel: "7 MB",
    status: "error",
    errorLabel: "Needs retry",
  },
]

const fileSizes: FileUploadSize[] = ["lg", "sm"]
const fileSets: FileSet[] = ["empty", "single", "queue"]

function getFileUploadDemoCopy(rtl: boolean) {
  return rtl
    ? {
        browseLabel: "\u062a\u0635\u0641\u062d",
        helperText:
          "\u0645\u0644\u0641\u0627\u062a SVG \u0623\u0648 PNG \u0623\u0648 PDF \u0623\u0648 CSV \u062d\u062a\u0649 50 MB",
        prompt:
          "\u0627\u0633\u062d\u0628 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0647\u0646\u0627\u060c \u0623\u0648",
      }
    : {
        browseLabel: "Browse",
        helperText: "SVG, PNG, PDF, or CSV up to 50 MB",
        prompt: "Drag and drop files here, or",
      }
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
          <DemoCard title="Small single file">
            <FileUpload {...getFileUploadDemoCopy(false)} files={uploadFiles.slice(0, 1)} size="sm" />
          </DemoCard>
          <DemoCard title="Empty disabled">
            <FileUpload
              {...getFileUploadDemoCopy(false)}
              disabled
              files={[]}
              helperText="Uploads are temporarily disabled"
            />
          </DemoCard>
          <DemoCard title="RTL queue">
            <FileUpload
              {...getFileUploadDemoCopy(true)}
              dir="rtl"
              files={uploadFiles.slice(0, 2)}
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
  const [multiple, setMultiple] = React.useState(true)
  const [disabled, setDisabled] = React.useState(false)
  const [rtl, setRtl] = React.useState(false)
  const [zoom, setZoom] = React.useState(1)
  const files =
    fileSet === "empty"
      ? []
      : fileSet === "single"
        ? uploadFiles.slice(0, 1)
        : uploadFiles

  return (
    <ComponentInspector
      id="file-upload-inspector"
      description="Inspect one File Upload with size, file queue, disabled, multi-file, and direction controls."
      canvasTitle="File Upload Canvas"
      canvasSummary={`${size} / ${fileSet} / ${rtl ? "RTL" : "LTR"} / ${disabled ? "disabled" : "enabled"}`}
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
                ["Uploading", "Spinner + cancel"],
                ["Error", "Warning + retry"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={640} baseHeight={size === "sm" ? 330 : 470} direction={rtl ? "rtl" : "ltr"}>
        <div className="w-[560px]">
          <FileUpload
            {...getFileUploadDemoCopy(rtl)}
            dir={rtl ? "rtl" : "ltr"}
            disabled={disabled}
            files={files}
            multiple={multiple}
            size={size}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}

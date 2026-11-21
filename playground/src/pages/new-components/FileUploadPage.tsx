import * as React from "react"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import {
  FileUpload,
  FileUploadPresentation,
  type FileUploadFile,
} from "@/banban-components/FileUpload"

const uploadFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", versionLabel: "v3", status: "uploaded" },
  { id: "uploaded-b", name: "Booking flow.pdf", sizeLabel: "1.1 MB", versionLabel: "v2", status: "uploaded" },
  { id: "uploading", name: "Floor plan.pdf", sizeLabel: "5.6 MB", versionLabel: "v1", status: "uploading" },
  { id: "error", name: "Price list.pdf", sizeLabel: "860 KB", versionLabel: "v4", status: "error", errorLabel: "Upload failed" },
]

const smallFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", status: "uploaded" },
  { id: "uploading", name: "Floor plan.pdf", sizeLabel: "5.6 MB", status: "uploading" },
  { id: "error", name: "Price list.pdf", sizeLabel: "860 KB", status: "error", errorLabel: "Upload failed" },
]

const progressFiles: FileUploadFile[] = [
  { id: "progress", name: "Clinic photo.jpg", progress: 40, sizeLabel: "3.2 MB", status: "uploading-progress" },
]

// The same four clinic files with Arabic names, sizes and status labels.
const rtlFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "ملخص العيادة.pdf", sizeLabel: "2.4 ميجابايت", versionLabel: "v3", status: "uploaded", uploadedLabel: "تم التحميل" },
  { id: "uploaded-b", name: "مسار الحجز.pdf", sizeLabel: "1.1 ميجابايت", versionLabel: "v2", status: "uploaded", uploadedLabel: "تم التحميل" },
  { id: "uploading", name: "مخطط الطابق.pdf", sizeLabel: "5.6 ميجابايت", versionLabel: "v1", status: "uploading", uploadLabel: "جاري التحميل..." },
  { id: "error", name: "قائمة الأسعار.pdf", sizeLabel: "860 كيلوبايت", versionLabel: "v4", status: "error", errorLabel: "فشل التحميل" },
]

const rtlCopy = {
  browseLabel: "انقر للتصفح",
  cancelLabel: "إلغاء التحميل",
  helperText: "ملفات غير محدودة، الحد الإجمالي 5 جيجابايت",
  moreLabel: "إجراءات أكثر",
  prompt: "قم بإسقاط ملفاتك هنا، أو",
  removeLabel: "إزالة الملف",
  retryLabel: "حاول مرة أخرى",
  title: "قم بسحب وإسقاط ملفاتك",
}

const baseCode = `import { FileUpload } from "@/components/ui/expanded/FileUpload"

export function FileUploadBase() {
  return <FileUpload files={[]} />
}`

const statusesCode = `const uploadFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", versionLabel: "v3", status: "uploaded" },
  { id: "uploaded-b", name: "Booking flow.pdf", sizeLabel: "1.1 MB", versionLabel: "v2", status: "uploaded" },
  { id: "uploading", name: "Floor plan.pdf", sizeLabel: "5.6 MB", versionLabel: "v1", status: "uploading" },
  { id: "error", name: "Price list.pdf", sizeLabel: "860 KB", versionLabel: "v4", status: "error", errorLabel: "Upload failed" },
]

<FileUpload files={uploadFiles} multiple />`

const smallCode = `const smallFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", status: "uploaded" },
  { id: "uploading", name: "Floor plan.pdf", sizeLabel: "5.6 MB", status: "uploading" },
  { id: "error", name: "Price list.pdf", sizeLabel: "860 KB", status: "error", errorLabel: "Upload failed" },
]

<FileUpload files={smallFiles} size="sm" />`

const progressCode = `const progressFiles: FileUploadFile[] = [
  { id: "progress", name: "Clinic photo.jpg", progress: 40, sizeLabel: "3.2 MB", status: "uploading-progress" },
]

<FileUpload files={progressFiles} />`

const hoverCode = `<FileUpload dropzoneState="hover" files={[]} />`

const buttonVariantCode = `<FileUpload files={[]} variant="button" />`

const disabledCode = `<FileUpload disabled files={[]} />`

const controlledCode = `const [files, setFiles] = React.useState<FileUploadFile[]>([
  { id: "clinic-brief", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", status: "uploaded" },
])

return (
  <FileUpload
    files={files}
    multiple
    onDrop={(fileList) =>
      setFiles((current) => [
        ...current,
        ...Array.from(fileList).map((file) => ({
          id: \`\${file.name}-\${file.lastModified}\`,
          name: file.name,
          sizeLabel: \`\${(file.size / 1024 / 1024).toFixed(1)} MB\`,
          status: "uploaded" as const,
        })),
      ])
    }
    onRemove={(fileId) =>
      setFiles((current) => current.filter((file) => file.id !== fileId))
    }
  />
)`

const rtlCode = `const rtlCopy = {
  browseLabel: "انقر للتصفح",
  cancelLabel: "إلغاء التحميل",
  helperText: "ملفات غير محدودة، الحد الإجمالي 5 جيجابايت",
  moreLabel: "إجراءات أكثر",
  prompt: "قم بإسقاط ملفاتك هنا، أو",
  removeLabel: "إزالة الملف",
  retryLabel: "حاول مرة أخرى",
  title: "قم بسحب وإسقاط ملفاتك",
}

const rtlFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "ملخص العيادة.pdf", sizeLabel: "2.4 ميجابايت", versionLabel: "v3", status: "uploaded", uploadedLabel: "تم التحميل" },
  { id: "uploaded-b", name: "مسار الحجز.pdf", sizeLabel: "1.1 ميجابايت", versionLabel: "v2", status: "uploaded", uploadedLabel: "تم التحميل" },
  { id: "uploading", name: "مخطط الطابق.pdf", sizeLabel: "5.6 ميجابايت", versionLabel: "v1", status: "uploading", uploadLabel: "جاري التحميل..." },
  { id: "error", name: "قائمة الأسعار.pdf", sizeLabel: "860 كيلوبايت", versionLabel: "v4", status: "error", errorLabel: "فشل التحميل" },
]

<FileUpload {...rtlCopy} dir="rtl" files={rtlFiles} multiple />`

function ControlledExample() {
  const [files, setFiles] = React.useState<FileUploadFile[]>([
    { id: "clinic-brief", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", status: "uploaded" },
  ])

  return (
    <FileUpload
      files={files}
      multiple
      onDrop={(fileList) =>
        setFiles((current) => [
          ...current,
          ...Array.from(fileList).map((file) => ({
            id: `${file.name}-${file.lastModified}`,
            name: file.name,
            sizeLabel: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
            status: "uploaded" as const,
          })),
        ])
      }
      onRemove={(fileId) =>
        setFiles((current) => current.filter((file) => file.id !== fileId))
      }
    />
  )
}

export default function FileUploadPage() {
  return (
    <ComponentDocPage
      componentId="file-upload"
      title="File Upload"
      description="Lets people drop or choose files and follow each upload's progress."
      base={{
        children: <FileUpload files={[]} />,
        code: baseCode,
        description:
          "The large inline dropzone with an empty queue. Everything below adds one axis of variation to this component.",
      }}
      alternatives={fileUploadAlternatives}
    />
  )
}

const attachedFiles = [
  { id: "clinic-brief", name: "Clinic brief.pdf" },
  { id: "floor-plan", name: "Floor plan.pdf" },
]

const rtlAttachedFiles = [
  { id: "clinic-brief", name: "ملخص العيادة.pdf" },
  { id: "floor-plan", name: "مخطط الطابق.pdf" },
]

const attachedCode = `import { FileUploadPresentation } from "@/components/ui/expanded/FileUpload"

export function AttachedFiles() {
  return (
    <FileUploadPresentation
      ariaLabel="Attachments"
      files={[
        { id: "clinic-brief", name: "Clinic brief.pdf", href: "/files/clinic-brief.pdf" },
        { id: "floor-plan", name: "Floor plan.pdf", href: "/files/floor-plan.pdf" },
      ]}
    />
  )
}`

const attachedRtlCode = `<FileUploadPresentation
  ariaLabel="المرفقات"
  dir="rtl"
  downloadLabel="تنزيل"
  files={[
    { id: "clinic-brief", name: "ملخص العيادة.pdf", href: "/files/clinic-brief.pdf" },
    { id: "floor-plan", name: "مخطط الطابق.pdf", href: "/files/floor-plan.pdf" },
  ]}
/>`

const fileUploadAlternatives: DocAlternative[] = [
  {
    id: "queue",
    title: "File statuses",
    code: statusesCode,
    children: <FileUpload files={uploadFiles} multiple />,
  },
  {
    id: "compact",
    title: "Small",
    code: smallCode,
    children: <FileUpload files={smallFiles} size="sm" />,
  },
  {
    id: "progress",
    title: "Upload progress",
    code: progressCode,
    children: <FileUpload files={progressFiles} />,
  },
  {
    id: "hover",
    title: "Drag over",
    code: hoverCode,
    children: <FileUpload dropzoneState="hover" files={[]} />,
  },
  {
    id: "button-variant",
    title: "With button",
    code: buttonVariantCode,
    children: <FileUpload files={[]} variant="button" />,
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: <FileUpload disabled files={[]} />,
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "attached",
    title: "Attached files",
    code: attachedCode,
    children: (
      <div className="w-full max-w-[var(--bh-width-lg-512)]">
        <FileUploadPresentation ariaLabel="Attachments" files={attachedFiles} />
      </div>
    ),
  },
  {
    id: "attached-rtl",
    title: "Attached files, right to left",
    code: attachedRtlCode,
    children: (
      <div className="w-full max-w-[var(--bh-width-lg-512)]">
        <FileUploadPresentation ariaLabel="المرفقات" dir="rtl" downloadLabel="تنزيل" files={rtlAttachedFiles} />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <FileUpload {...rtlCopy} dir="rtl" files={rtlFiles} multiple />
    ),
  },
]

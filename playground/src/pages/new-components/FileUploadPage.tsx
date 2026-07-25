import * as React from "react"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import {
  FileUpload,
  type FileUploadFile,
} from "@/banban-components/FileUpload"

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

function getFileUploadDemoCopy(rtl: boolean) {
  return rtl
    ? {
        browseLabel: "انقر للتصفح",
        cancelLabel: "إلغاء التحميل",
        helperText:
          "ملفات غير محدودة، الحد الإجمالي 5 جيجابايت",
        moreLabel: "إجراءات أكثر",
        prompt:
          "قم بإسقاط ملفاتك هنا، أو",
        removeLabel: "إزالة الملف",
        retryLabel:
          "زر الرابط",
        title:
          "قم بسحب وإسقاط ملفاتك",
      }
    : {}
}

function getRtlFiles(files: FileUploadFile[]) {
  return files.map((file) => ({
    ...file,
    errorLabel:
      file.status === "error"
        ? "فشل التحميل"
        : file.errorLabel,
    name: "اسم الملف.pdf",
    uploadedLabel:
      file.status === "uploaded"
        ? "تم التحميل"
        : file.uploadedLabel,
    uploadLabel:
      file.status === "uploading"
        ? "جاري التحميل..."
        : file.uploadLabel,
  }))
}

const baseCode = `import { FileUpload } from "@/components/ui/expanded/FileUpload"

export function FileUploadBase() {
  return <FileUpload files={[]} />
}`

const queueCode = `const uploadFiles: FileUploadFile[] = [
  { id: "uploaded-a", name: "file-name.pdf", sizeLabel: "32mb", versionLabel: "v1.2.2", status: "uploaded" },
  { id: "uploaded-b", name: "file-name.pdf", sizeLabel: "32mb", versionLabel: "v1.2.2", status: "uploaded" },
  { id: "uploading", name: "file-name.pdf", sizeLabel: "32mb", versionLabel: "v1.2.2", status: "uploading" },
  { id: "error", name: "file-name.pdf", sizeLabel: "32mb", versionLabel: "v1.2.2", status: "error", errorLabel: "Upload failed" },
]

<FileUpload files={uploadFiles} multiple />`

const compactCode = `const smallUploadFiles = uploadFiles.map((file) => ({
  ...file,
  sizeLabel: "32 KB",
  versionLabel: undefined,
}))

<FileUpload files={smallUploadFiles} size="sm" />`

const progressCode = `const progressFiles: FileUploadFile[] = [
  { id: "progress", name: "file-name.pdf", progress: 40, sizeLabel: "32 KB", status: "uploading-progress" },
]

<FileUpload files={progressFiles} />`

const hoverCode = `<FileUpload dropzoneState="hover" files={[]} />`

const buttonVariantCode = `<FileUpload files={[]} variant="button" />`

const disabledCode = `<FileUpload disabled files={[]} />`

const rtlCode = `const rtlCopy = {
  browseLabel: "انقر للتصفح",
  cancelLabel: "إلغاء التحميل",
  helperText: "ملفات غير محدودة، الحد الإجمالي 5 جيجابايت",
  moreLabel: "إجراءات أكثر",
  prompt: "قم بإسقاط ملفاتك هنا، أو",
  removeLabel: "إزالة الملف",
  retryLabel: "زر الرابط",
  title: "قم بسحب وإسقاط ملفاتك",
}

<FileUpload {...rtlCopy} dir="rtl" files={rtlFiles} multiple />`

export default function FileUploadPage() {
  return (
    <ComponentDocPage
      componentId="file-upload"
      title="File Upload"
      description="Drag-and-drop upload zones with queued-file rows: large and compact sizes, the inline and button dropzone variants, uploaded, uploading, progress, and error rows, disabled behavior, and RTL mirroring with Arabic copy."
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

const fileUploadAlternatives: DocAlternative[] = [
  {
    id: "queue",
    title: "Large queue",
    description:
      "The default large size with every row status in one list: two uploaded files, one uploading file, and one failed upload with its retry action.",
    code: queueCode,
    children: (
      <FileUpload
        {...getFileUploadDemoCopy(false)}
        files={uploadFiles}
        multiple
      />
    ),
  },
  {
    id: "compact",
    title: "Small queue",
    description:
      "`size=\"sm\"` narrows the root, collapses each row to a single headline, and moves the status icon out to the row end.",
    code: compactCode,
    children: (
      <FileUpload
        {...getFileUploadDemoCopy(false)}
        files={smallUploadFiles}
        size="sm"
      />
    ),
  },
  {
    id: "progress",
    title: "Progress row",
    description:
      "The `uploading-progress` status renders a determinate progress bar with its own `role=\"progressbar\"` and percentage label.",
    code: progressCode,
    children: (
      <FileUpload {...getFileUploadDemoCopy(false)} files={progressFiles} />
    ),
  },
  {
    id: "hover",
    title: "Hover dropzone",
    description:
      "`dropzoneState=\"hover\"` pins the drag-over treatment so the stronger border and icon emphasis can be reviewed statically.",
    code: hoverCode,
    children: (
      <FileUpload
        {...getFileUploadDemoCopy(false)}
        dropzoneState="hover"
        files={[]}
      />
    ),
  },
  {
    id: "button-variant",
    title: "Title and button",
    description:
      "`variant=\"button\"` swaps the inline browse link for a title, helper text, and a real Button, and grows the dropzone to its taller minimum height.",
    code: buttonVariantCode,
    children: (
      <FileUpload {...getFileUploadDemoCopy(false)} files={[]} variant="button" />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "The disabled dropzone stops pointer and file input interaction and drops the border and copy to the disabled tokens.",
    code: disabledCode,
    children: (
      <FileUpload {...getFileUploadDemoCopy(false)} disabled files={[]} />
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic prompt, helper text, row labels, and action labels. The dropzone, row layout, and action cluster all mirror through logical layout.",
    code: rtlCode,
    children: (
      <FileUpload
        {...getFileUploadDemoCopy(true)}
        dir="rtl"
        files={getRtlFiles(uploadFiles)}
        multiple
      />
    ),
  },
]

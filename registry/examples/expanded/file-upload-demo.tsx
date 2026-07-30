import {
  FileUpload,
  type FileUploadFile,
} from "@/components/ui/expanded/FileUpload"

const uploadFiles: FileUploadFile[] = [
  {
    id: "uploaded",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    status: "uploaded",
    versionLabel: "v1.2.2",
  },
  {
    id: "uploading",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    status: "uploading",
    versionLabel: "v1.2.2",
  },
  {
    id: "progress",
    name: "file-name.pdf",
    progress: 40,
    sizeLabel: "32 KB",
    status: "uploading-progress",
  },
  {
    errorLabel: "Upload failed",
    id: "error",
    name: "file-name.pdf",
    sizeLabel: "32mb",
    status: "error",
    versionLabel: "v1.2.2",
  },
]

export function FileUploadDemo() {
  return (
    <div className="grid items-start gap-[var(--bh-space-4xl-20)] xl:grid-cols-2">
      <FileUpload
        files={uploadFiles}
        multiple
      />
      <FileUpload
        files={uploadFiles}
        size="sm"
      />
      <FileUpload
        dropzoneState="hover"
        files={uploadFiles.slice(0, 1)}
        variant="button"
      />
      <FileUpload
        disabled
        files={[]}
      />
    </div>
  )
}

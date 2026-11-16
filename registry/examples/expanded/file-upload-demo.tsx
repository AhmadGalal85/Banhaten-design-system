import {
  FileUpload,
  type FileUploadFile,
} from "@/components/ui/expanded/FileUpload"

const uploadFiles: FileUploadFile[] = [
  {
    id: "uploaded",
    name: "Clinic brief.pdf",
    sizeLabel: "2.4 MB",
    status: "uploaded",
    versionLabel: "v3",
  },
  {
    id: "uploading",
    name: "Floor plan.pdf",
    sizeLabel: "5.6 MB",
    status: "uploading",
    versionLabel: "v1",
  },
  {
    id: "progress",
    name: "Clinic photo.jpg",
    progress: 40,
    sizeLabel: "3.2 MB",
    status: "uploading-progress",
  },
  {
    errorLabel: "Upload failed",
    id: "error",
    name: "Price list.pdf",
    sizeLabel: "860 KB",
    status: "error",
    versionLabel: "v4",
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

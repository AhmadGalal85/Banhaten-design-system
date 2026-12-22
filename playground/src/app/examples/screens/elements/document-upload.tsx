import { Button } from "@/components/ui/button"
import { FileUpload, type FileUploadFile } from "@/components/ui/expanded/FileUpload"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A document upload card for a leave request: drop zone, one uploaded and one uploading file, and save actions.",
  components: ["File upload", "Button"],
}

const files: FileUploadFile[] = [
  { id: "medical-note", name: "medical-note.pdf", sizeLabel: "96 KB", status: "uploaded" },
  { id: "leave-form", name: "leave-form.pdf", progress: 40, sizeLabel: "1.2 MB", status: "uploading-progress" },
]

export function Screen() {
  return (
    <section
      aria-label="Upload documents"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,6%,24px)] shadow-[var(--elevation-02)]
        [--bh-file-upload-content-max-width:100%] [&>.ds-file-upload]:gap-[var(--bh-space-4xl-20)]! [&>.ds-file-upload>ul]:gap-[var(--bh-space-md-8)]!
        [&_.ds-file-upload-row_strong]:whitespace-normal! [&_.ds-file-upload-row_strong]:[overflow-wrap:anywhere]`}
    >
      <header className="flex flex-col gap-[var(--bh-space-xxs-2)]">
        <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Upload documents</h2>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
          Attach them to your leave request for 9–11 Dec
        </p>
      </header>

      <FileUpload
        accept=".pdf,.jpg,.jpeg,.png"
        files={files}
        helperText="PDF, JPG or PNG · up to 10 MB each"
        multiple
        size="sm"
      />

      <div className="flex items-center justify-end gap-[var(--bh-space-md-8)]">
        <Button size="md" variant="secondary">
          Cancel
        </Button>
        <Button size="md">Save documents</Button>
      </div>
    </section>
  )
}

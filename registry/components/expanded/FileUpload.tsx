import { useRef, useState, type CSSProperties, type ChangeEvent, type DragEvent, type MouseEvent, type ReactNode } from "react";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  FileTextIcon,
  LoaderCircleIcon,
  MoreHorizontalIcon,
  Trash2Icon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import "./fileUpload.css";

export type FileUploadSize = "lg" | "sm";
export type FileUploadVariant = "default" | "button";
export type FileUploadDropzoneState = "default" | "hover";
export type FileUploadItemStatus = "uploaded" | "uploading" | "uploading-progress" | "error";

export type FileUploadFile = {
  errorLabel?: string;
  extensionLabel?: string;
  id: string;
  name: string;
  progress?: number;
  progressLabel?: string;
  sizeLabel: string;
  status: FileUploadItemStatus;
  uploadedLabel?: string;
  uploadLabel?: string;
  versionLabel?: string;
};

export type FileUploadProps = {
  accept?: string;
  browseLabel?: string;
  cancelLabel?: string;
  dir?: "ltr" | "rtl" | "auto";
  disabled?: boolean;
  dropzoneState?: FileUploadDropzoneState;
  files?: FileUploadFile[];
  helperText?: string;
  moreLabel?: string;
  multiple?: boolean;
  onBrowse?: () => void;
  onCancel?: (fileId: string) => void;
  onDrop?: (files: FileList) => void;
  onMore?: (fileId: string) => void;
  onRemove?: (fileId: string) => void;
  onRetry?: (fileId: string) => void;
  prompt?: string;
  removeLabel?: string;
  retryLabel?: string;
  size?: FileUploadSize;
  title?: string;
  variant?: FileUploadVariant;
};

export function FileUpload({
  accept,
  browseLabel,
  cancelLabel = "Cancel upload",
  dir = "ltr",
  disabled = false,
  dropzoneState = "default",
  files = [],
  helperText,
  moreLabel = "More file actions",
  multiple = false,
  onBrowse,
  onCancel,
  onDrop,
  onMore,
  onRemove,
  onRetry,
  prompt,
  removeLabel = "Remove file",
  retryLabel = "Try again",
  size = "lg",
  title,
  variant = "default",
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isHover = dropzoneState === "hover" || isDragging;

  const resolvedPrompt =
    prompt ?? (variant === "button" ? "Drag and drop your files" : "Drop your files here, or");
  const resolvedBrowseLabel = browseLabel ?? (variant === "button" ? "Or choose files" : "click to browse");
  const resolvedHelperText = helperText ?? "Unlimited files, 5GB total limit";

  function browse() {
    if (disabled) return;
    onBrowse?.();
    inputRef.current?.click();
  }

  function handleDropzoneClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof HTMLElement && event.target.closest("button")) return;
    browse();
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = event.currentTarget.files;
    if (selectedFiles?.length) {
      onDrop?.(selectedFiles);
    }
    event.currentTarget.value = "";
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    if (disabled) return;
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    if (disabled) return;
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length) {
      onDrop?.(event.dataTransfer.files);
    }
  }

  return (
    <div className={cx("ds-file-upload", `ds-file-upload--${size}`, `ds-file-upload--${variant}`)} dir={dir}>
      <div
        aria-disabled={disabled || undefined}
        className={cx("ds-file-upload__dropzone", isHover && "is-hover")}
        onClick={handleDropzoneClick}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          accept={accept}
          className="ds-file-upload__input"
          disabled={disabled}
          multiple={multiple}
          onChange={handleInputChange}
          ref={inputRef}
          type="file"
        />
        <span className="ds-file-upload__icon" aria-hidden="true">
          <UploadCloudIcon />
        </span>

        {variant === "button" ? (
          <>
            <div className="ds-file-upload__copy">
              <p className="ds-file-upload__title">{title ?? resolvedPrompt}</p>
              {resolvedHelperText && <span className="ds-file-upload__helper">{resolvedHelperText}</span>}
            </div>
            <Button className="ds-file-upload__button" disabled={disabled} onClick={browse} type="button">
              {resolvedBrowseLabel}
            </Button>
          </>
        ) : (
          <div className="ds-file-upload__copy">
            {(resolvedPrompt || resolvedBrowseLabel) && (
              <p className="ds-file-upload__title">
                {resolvedPrompt}{" "}
                {resolvedBrowseLabel && (
                  <button className="ds-file-upload__browse" disabled={disabled} onClick={browse} type="button">
                    {resolvedBrowseLabel}
                  </button>
                )}
              </p>
            )}
            {resolvedHelperText && <span className="ds-file-upload__helper">{resolvedHelperText}</span>}
          </div>
        )}
      </div>

      {files.length > 0 && (
        <ul className="ds-file-upload__list" aria-label="Queued files">
          {files.map((file) => (
            <FileUploadRow
              cancelLabel={cancelLabel}
              file={file}
              key={file.id}
              moreLabel={moreLabel}
              onCancel={onCancel}
              onMore={onMore}
              onRemove={onRemove}
              onRetry={onRetry}
              removeLabel={removeLabel}
              retryLabel={retryLabel}
              size={size}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function FileUploadRow({
  cancelLabel,
  file,
  moreLabel,
  onCancel,
  onMore,
  onRemove,
  onRetry,
  removeLabel,
  retryLabel,
  size,
}: {
  cancelLabel: string;
  file: FileUploadFile;
  moreLabel: string;
  onCancel?: (fileId: string) => void;
  onMore?: (fileId: string) => void;
  onRemove?: (fileId: string) => void;
  onRetry?: (fileId: string) => void;
  removeLabel: string;
  retryLabel: string;
  size: FileUploadSize;
}) {
  const isSmall = size === "sm";
  const isProgress = file.status === "uploading-progress";
  const progressValue = clampProgress(file.progress ?? 40);
  const progressLabel = file.progressLabel ?? `${progressValue}%`;
  const uploadedLabel = file.uploadedLabel ?? "Uploaded";
  const uploadLabel = file.uploadLabel ?? "Uploading...";
  const errorLabel = file.errorLabel ?? "Upload failed";

  return (
    <li className={cx("ds-file-upload-row", `ds-file-upload-row--${size}`, `ds-file-upload-row--${file.status}`)}>
      <div className="ds-file-upload-row__content">
        <FileTypeIcon label={file.extensionLabel ?? getExtensionLabel(file.name)} size={size} />

        <div className="ds-file-upload-row__copy">
          {isSmall || isProgress ? (
            <div className="ds-file-upload-row__headline">
              <strong title={file.name}>{file.name}</strong>
              <span aria-hidden="true" className="ds-file-upload-row__dot">
                {"\u00b7"}
              </span>
              <span>{file.sizeLabel}</span>
            </div>
          ) : (
            <>
              <strong title={file.name}>{file.name}</strong>
              <div className="ds-file-upload-row__details">
                <span>{getMetaLabel(file)}</span>
                {(file.status === "uploaded" || file.status === "uploading" || file.status === "error") && (
                  <span className="ds-file-upload-row__state">
                    <StatusIcon status={file.status} />
                    {file.status === "uploaded" && <span>{uploadedLabel}</span>}
                    {file.status === "uploading" && <span>{uploadLabel}</span>}
                    {file.status === "error" && <span>{errorLabel}</span>}
                  </span>
                )}
              </div>
            </>
          )}

          {isProgress && (
            <div className="ds-file-upload-row__progress" aria-label={`Upload progress ${progressLabel}`}>
              <span className="ds-file-upload-row__progress-track">
                <span className="ds-file-upload-row__progress-fill" style={{ width: `${progressValue}%` }} />
              </span>
              <span className="ds-file-upload-row__progress-label">{progressLabel}</span>
            </div>
          )}

          {!isSmall && file.status === "error" && (
            <button className="ds-file-upload-row__retry" onClick={() => onRetry?.(file.id)} type="button">
              {retryLabel}
            </button>
          )}
        </div>
      </div>

      {isSmall && file.status !== "uploaded" && file.status !== "uploading-progress" && (
        <StatusIcon status={file.status} standalone />
      )}

      <div className="ds-file-upload-row__actions">
        {file.status === "uploaded" && (
          <IconAction ariaLabel={`${moreLabel}: ${file.name}`} icon={<MoreHorizontalIcon />} onClick={() => onMore?.(file.id)} />
        )}
        {file.status === "uploading" && (
          <IconAction ariaLabel={`${cancelLabel}: ${file.name}`} icon={<XIcon />} onClick={() => onCancel?.(file.id)} />
        )}
        {file.status !== "uploading" && (
          <IconAction ariaLabel={`${removeLabel}: ${file.name}`} icon={<Trash2Icon />} onClick={() => onRemove?.(file.id)} />
        )}
      </div>
    </li>
  );
}

function FileTypeIcon({ label, size }: { label: string; size: FileUploadSize }) {
  const iconLabel = normalizeExtensionLabel(label);
  const icon = resolveFileIconVariant(iconLabel);
  const badgeX = icon.badgeX ?? getFileIconBadgeX(icon.badgeWidth);
  const badgeStyle = {
    "--ds-file-upload-file-badge-bg": icon.badgeFill,
    "--ds-file-upload-file-badge-start": `${badgeX}px`,
    "--ds-file-upload-file-badge-width": `${icon.badgeWidth}px`,
  } as CSSProperties;

  return (
    <span className={cx("ds-file-upload-file-icon", `ds-file-upload-file-icon--${size}`)} aria-hidden="true">
      <FileTextIcon className="ds-file-upload-file-icon__svg" focusable="false" strokeWidth={1.8} />
      <span className="ds-file-upload-file-icon__badge" style={badgeStyle}>
        {iconLabel}
      </span>
    </span>
  );
}

type FileIconVariant = {
  badgeFill: string;
  badgeWidth: number;
  badgeX?: number;
};

const FILE_ICON_VARIANTS = {
  AI: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 20 },
  AVI: { badgeFill: "var(--bh-bg-accent-lime-default)", badgeWidth: 21 },
  BMP: { badgeFill: "var(--bh-bg-accent-lime-default)", badgeWidth: 24 },
  CRD: { badgeFill: "var(--bh-bg-accent-green-default)", badgeWidth: 23 },
  CSV: { badgeFill: "var(--bh-bg-accent-green-default)", badgeWidth: 23 },
  DLL: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 21 },
  DOC: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 24 },
  DOCX: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 29 },
  EPS: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 21 },
  EXE: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 21 },
  FIG: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 20 },
  FLV: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 20 },
  GIF: { badgeFill: "var(--bh-bg-accent-rose-default)", badgeWidth: 19 },
  HTML: { badgeFill: "var(--bh-bg-accent-lime-default)", badgeWidth: 30, badgeX: 3 },
  IMG: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 22 },
  ISO: { badgeFill: "var(--bh-bg-neutral-default)", badgeWidth: 19 },
  JAVA: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 27 },
  JPG: { badgeFill: "var(--bh-bg-accent-fuchsia-default)", badgeWidth: 22 },
  JSON: { badgeFill: "var(--bh-bg-neutral-default)", badgeWidth: 28 },
  MID: { badgeFill: "var(--bh-bg-accent-fuchsia-default)", badgeWidth: 23 },
  MOV: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 25 },
  MP3: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 24 },
  MP4: { badgeFill: "var(--bh-bg-accent-rose-default)", badgeWidth: 24 },
  MPEG: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 30, badgeX: 3 },
  PDF: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 22 },
  PNG: { badgeFill: "var(--bh-bg-accent-aqua-default)", badgeWidth: 23 },
  PPT: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 22 },
  PPTX: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 28 },
  PSD: { badgeFill: "var(--bh-bg-accent-blue-default)", badgeWidth: 22 },
  PUB: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 22 },
  RAR: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 22 },
  RAW: { badgeFill: "var(--bh-bg-accent-sky-base)", badgeWidth: 25 },
  RSS: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 22 },
  SVG: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 23 },
  TIFF: { badgeFill: "var(--bh-bg-accent-fuchsia-default)", badgeWidth: 23 },
  TXT: { badgeFill: "var(--bh-bg-neutral-default)", badgeWidth: 22 },
  WAV: { badgeFill: "var(--bh-bg-accent-amber-default)", badgeWidth: 25 },
  WMA: { badgeFill: "var(--bh-bg-accent-golden-default)", badgeWidth: 28 },
  XML: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 23 },
  XSL: { badgeFill: "var(--bh-bg-accent-green-default)", badgeWidth: 21 },
  XSLX: { badgeFill: "var(--bh-bg-accent-green-default)", badgeWidth: 27 },
  ZIP: { badgeFill: "var(--bh-bg-accent-aqua-default)", badgeWidth: 21 },
} satisfies Record<string, FileIconVariant>;

const FILE_ICON_ALIASES: Record<string, keyof typeof FILE_ICON_VARIANTS> = {
  CDR: "CRD",
  JPEG: "JPG",
  XLS: "XSL",
  XLSX: "XSLX",
};

function resolveFileIconVariant(label: string): FileIconVariant {
  const directVariant = FILE_ICON_VARIANTS[label as keyof typeof FILE_ICON_VARIANTS];
  if (directVariant) return directVariant;

  const aliasedVariant = FILE_ICON_ALIASES[label];
  if (aliasedVariant) return FILE_ICON_VARIANTS[aliasedVariant];

  const badgeWidth = label.length <= 2 ? 20 : label.length >= 4 ? 30 : 23;
  return { badgeFill: "var(--bh-bg-neutral-default)", badgeWidth, badgeX: getFileIconBadgeX(badgeWidth) };
}

function getFileIconBadgeX(badgeWidth: number) {
  return badgeWidth >= 30 ? 3 : 5;
}

function StatusIcon({
  standalone = false,
  status,
}: {
  standalone?: boolean;
  status: Exclude<FileUploadItemStatus, "uploading-progress">;
}) {
  return (
    <span
      className={cx(
        "ds-file-upload-row__status",
        standalone && "ds-file-upload-row__status--standalone",
        `ds-file-upload-row__status--${status}`
      )}
      aria-label={getStatusLabel(status)}
    >
      {status === "uploaded" && <CircleCheckIcon />}
      {status === "uploading" && <LoaderCircleIcon />}
      {status === "error" && <CircleAlertIcon />}
    </span>
  );
}

function IconAction({
  ariaLabel,
  icon,
  onClick,
}: {
  ariaLabel: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button aria-label={ariaLabel} className="ds-file-upload-row__action" onClick={onClick} size="icon-sm" type="button" variant="ghost">
      {icon}
    </Button>
  );
}

function getExtensionLabel(name: string) {
  const extension = name.split(".").pop();
  if (!extension || extension === name) return "FILE";
  return normalizeExtensionLabel(extension);
}

function normalizeExtensionLabel(label: string) {
  const normalized = label.trim().replace(/^\./, "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return normalized ? normalized.slice(0, 4) : "FILE";
}

function getMetaLabel(file: FileUploadFile) {
  return [file.sizeLabel, file.versionLabel].filter(Boolean).join(" \u00b7 ");
}

function getStatusLabel(status: Exclude<FileUploadItemStatus, "uploading-progress">) {
  if (status === "uploaded") return "Uploaded";
  if (status === "uploading") return "Uploading";
  return "Upload failed";
}

function clampProgress(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

import { useRef, useState, type CSSProperties, type ChangeEvent, type DragEvent, type MouseEvent, type ReactNode } from "react";

import { useInteractionSound } from "@/hooks/use-interaction-sound";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Progress } from "@/components/ui/progress";
import {
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  MoreHoriz as MoreHorizIcon,
  ProgressActivity as ProgressActivityIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500";
import {
  CheckCircle as CheckCircleFilledIcon,
  Error as ErrorFilledIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500/filled";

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
  /** Decorative artwork in place of the default cloud icon. */
  illustration?: ReactNode;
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
  dir,
  disabled = false,
  dropzoneState = "default",
  files = [],
  helperText,
  illustration,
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
  const play = useInteractionSound();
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
    if (!disabled && selectedFiles?.length) {
      play?.("attach");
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
      play?.("attach");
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
        <span className={illustration == null ? "ds-file-upload__icon" : "ds-file-upload__illustration"} aria-hidden="true">
          {illustration ?? <CloudUploadIcon aria-hidden="true" focusable="false" />}
        </span>

        {variant === "button" ? (
          <>
            <div className="ds-file-upload__copy">
              <p className="ds-file-upload__title">{title ?? resolvedPrompt}</p>
              {resolvedHelperText && <span className="ds-file-upload__helper">{resolvedHelperText}</span>}
            </div>
            <Button className="ds-file-upload__button" disabled={disabled} onClick={browse} size="lg" type="button">
              {resolvedBrowseLabel}
            </Button>
          </>
        ) : (
          <div className="ds-file-upload__copy">
            {(resolvedPrompt || resolvedBrowseLabel) && (
              <p className="ds-file-upload__title">
                {resolvedPrompt}{" "}
                {resolvedBrowseLabel && (
                  <Button className="ds-file-upload__browse" disabled={disabled} inline onClick={browse} size="sm" type="button" variant="link">
                    {resolvedBrowseLabel}
                  </Button>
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
              onRemove={onRemove && ((id) => {
                onRemove(id);
                play?.("remove");
              })}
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

export type FileUploadPresentationFile = {
  /** Suggested file name for a link download; `true` keeps the server's name. */
  download?: boolean | string;
  /** Per-file override of the list's `downloadLabel`. */
  downloadLabel?: string;
  /** Makes the Download action a link to the file. */
  href?: string;
  id: string;
  name: string;
  onDownload?: (fileId: string) => void;
};

export type FileUploadPresentationProps = {
  ariaLabel?: string;
  className?: string;
  dir?: "ltr" | "rtl" | "auto";
  /** Label of each row's Download link. Defaults to "Download". */
  downloadLabel?: string;
  files: FileUploadPresentationFile[];
};

/**
 * Figma "FileUploadPresentation": files that are already attached, shown read-only in one bordered list.
 * Each row is a paperclip, the file name and an inline Download link; a Divider joins the rows.
 */
export function FileUploadPresentation({
  ariaLabel,
  className,
  dir,
  downloadLabel = "Download",
  files,
}: FileUploadPresentationProps) {
  return (
    <ul aria-label={ariaLabel} className={cx("ds-file-upload-presentation", className)} dir={dir}>
      {files.map((file, index) => {
        const label = file.downloadLabel ?? downloadLabel;

        return (
          <li className="ds-file-upload-presentation__item" key={file.id}>
            {index > 0 ? <Divider className="ds-file-upload-presentation__divider" decorative /> : null}
            <div className="ds-file-upload-presentation__row">
              <span className="ds-file-upload-presentation__content">
                <AttachFileIcon aria-hidden="true" className="ds-file-upload-presentation__icon" focusable="false" />
                <span className="ds-file-upload-presentation__name" dir="auto" title={file.name}>
                  {file.name}
                </span>
              </span>
              {file.href ? (
                <Button
                  aria-label={`${label} ${file.name}`}
                  asChild
                  className="ds-file-upload-presentation__action"
                  inline
                  size="lg"
                  variant="link"
                >
                  <a download={file.download} href={file.href} onClick={() => file.onDownload?.(file.id)}>
                    {label}
                  </a>
                </Button>
              ) : (
                <Button
                  aria-label={`${label} ${file.name}`}
                  className="ds-file-upload-presentation__action"
                  inline
                  onClick={() => file.onDownload?.(file.id)}
                  size="lg"
                  type="button"
                  variant="link"
                >
                  {label}
                </Button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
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
            <Progress
              aria-label={`Upload progress ${progressLabel}`}
              className="ds-file-upload-row__progress"
              indicator={progressLabel}
              labelPosition="inline"
              size={size}
              tone="green"
              value={progressValue}
            />
          )}

          {!isSmall && file.status === "error" && (
            <Button className="ds-file-upload-row__retry" inline linkStyle="danger" onClick={() => onRetry?.(file.id)} type="button" underline variant="link">
              {retryLabel}
            </Button>
          )}
        </div>
      </div>

      {isSmall && file.status !== "uploaded" && file.status !== "uploading-progress" && (
        <StatusIcon status={file.status} standalone />
      )}

      <div className="ds-file-upload-row__actions">
        {file.status === "uploaded" && (
          <IconAction ariaLabel={`${moreLabel}: ${file.name}`} icon={<MoreHorizIcon aria-hidden="true" focusable="false" />} onClick={() => onMore?.(file.id)} />
        )}
        {file.status === "uploading" && (
          <IconAction ariaLabel={`${cancelLabel}: ${file.name}`} icon={<CloseIcon aria-hidden="true" focusable="false" />} onClick={() => onCancel?.(file.id)} />
        )}
        {file.status !== "uploading" && (
          <IconAction ariaLabel={`${removeLabel}: ${file.name}`} icon={<DeleteIcon aria-hidden="true" focusable="false" />} onClick={() => onRemove?.(file.id)} />
        )}
      </div>
    </li>
  );
}

function FileTypeIcon({ label, size }: { label: string; size: FileUploadSize }) {
  const iconLabel = normalizeExtensionLabel(label);
  const icon = resolveFileIconVariant(iconLabel);
  const badgeX = icon.badgeX ?? getFileIconBadgeX(icon.badgeWidth);
  const badgeTextX = badgeX + icon.badgeWidth / 2;
  const badgeStyle = {
    "--ds-file-upload-file-badge-bg": icon.badgeFill,
  } as CSSProperties;

  return (
    <span className={cx("ds-file-upload-file-icon", `ds-file-upload-file-icon--${size}`)} style={badgeStyle} aria-hidden="true">
      <svg className="ds-file-upload-file-icon__svg" viewBox="0 0 40 40" fill="none" focusable="false">
        <path
          className="ds-file-upload-file-icon__page"
          d="M13 3.5H24.1719C24.5696 3.50008 24.9512 3.65822 25.2324 3.93945L34.0605 12.7676C34.3418 13.0488 34.4999 13.4304 34.5 13.8281V33C34.5 34.933 32.933 36.5 31 36.5H13C11.067 36.5 9.5 34.933 9.5 33V7C9.5 5.067 11.067 3.5 13 3.5Z"
        />
        <path
          className="ds-file-upload-file-icon__fold"
          d="M24.5 3.59117V9.21432C24.5 11.4235 26.2909 13.2143 28.5 13.2143H34.0414"
        />
        <rect className="ds-file-upload-file-icon__badge" x={badgeX} y="20" width={icon.badgeWidth} height="12" rx="3" />
        <text className="ds-file-upload-file-icon__label" x={badgeTextX} y="26.55" textAnchor="middle" dominantBaseline="middle">
          {iconLabel}
        </text>
      </svg>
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
  DOC: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 24 },
  DOCX: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 29 },
  EPS: { badgeFill: "var(--bh-bg-accent-purple-default)", badgeWidth: 21 },
  EXE: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 21 },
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
  MPEG: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 30, badgeX: 3 },
  PDF: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 22 },
  PNG: { badgeFill: "var(--bh-bg-accent-aqua-default)", badgeWidth: 23 },
  PPT: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 22 },
  PPTX: { badgeFill: "var(--bh-bg-accent-red-default)", badgeWidth: 28 },
  PSD: { badgeFill: "var(--bh-bg-accent-blue-default)", badgeWidth: 22 },
  PUB: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 22 },
  RAR: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 22 },
  RAW: { badgeFill: "var(--bh-bg-accent-sky-default)", badgeWidth: 25 },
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
      aria-hidden={standalone ? undefined : "true"}
      aria-label={standalone ? getStatusLabel(status) : undefined}
      className={cx(
        "ds-file-upload-row__status",
        standalone && "ds-file-upload-row__status--standalone",
        `ds-file-upload-row__status--${status}`
      )}
      role={standalone ? "img" : undefined}
    >
      {status === "uploaded" && <CheckCircleFilledIcon aria-hidden="true" focusable="false" />}
      {status === "uploading" && <ProgressActivityIcon aria-hidden="true" focusable="false" />}
      {status === "error" && <ErrorFilledIcon aria-hidden="true" focusable="false" />}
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

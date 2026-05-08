"use client";

import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  ImageUploadIcon,
  Pdf01Icon,
  UploadCircle01Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

import { formatFileSize, type DocumentItem } from "./types";

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_LABEL = "10MB";
const ACCEPT = "image/*,application/pdf";

type DocumentFieldProps = {
  id: string;
  label: string;
  description: string;
  value: DocumentItem | null;
  onChange: (file: File) => void;
  onClear: () => void;
  required?: boolean;
};

function isAcceptedType(file: File): boolean {
  return file.type.startsWith("image/") || file.type === "application/pdf";
}

export function DocumentField({
  id,
  label,
  description,
  value,
  onChange,
  onClear,
  required,
}: DocumentFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSelected(file: File) {
    if (!isAcceptedType(file)) {
      setError("File must be a PDF or image (PNG, JPEG).");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`File is too large. Max ${MAX_LABEL}.`);
      return;
    }
    setError(null);
    onChange(file);
  }

  const isImage = value?.file.type.startsWith("image/") ?? false;
  const isPdf = value?.file.type === "application/pdf";

  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden className="ml-1 text-primary">
            *
          </span>
        )}
      </FieldLabel>
      <FieldDescription>{description}</FieldDescription>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) handleSelected(file);
          event.target.value = "";
        }}
      />

      {value ? (
        <div className="flex items-center gap-3 border border-input bg-background/40 p-3">
          <div
            aria-hidden
            className="ring-foreground/5 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1"
          >
            {isImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={value.url}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <HugeiconsIcon
                icon={isPdf ? Pdf01Icon : UploadCircle01Icon}
                size={20}
                strokeWidth={1.6}
                className={isPdf ? "text-rose-500" : "text-muted-foreground"}
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{value.file.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(value.file.size)}
              {isPdf ? " · PDF" : isImage ? " · Image" : ""}
            </p>
          </div>

          <div className="flex shrink-0 gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2"
              onClick={() => inputRef.current?.click()}
            >
              <HugeiconsIcon
                icon={ImageUploadIcon}
                size={14}
                strokeWidth={1.8}
              />
              Replace
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={() => {
                onClear();
                setError(null);
              }}
              aria-label={`Remove ${label}`}
            >
              <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2.2} />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="border-input hover:border-primary/40 hover:bg-primary/5 focus-visible:border-ring focus-visible:ring-ring/50 group/upload flex flex-col items-center justify-center gap-1.5 border border-dashed bg-background/40 px-4 py-8 text-muted-foreground transition-colors outline-none focus-visible:ring-1"
        >
          <HugeiconsIcon
            icon={UploadCircle01Icon}
            size={24}
            strokeWidth={1.6}
          />
          <span className="text-xs font-medium text-foreground">
            Click to upload
          </span>
          <span className="text-[11px]">
            PDF, PNG, or JPEG · up to {MAX_LABEL}
          </span>
        </button>
      )}

      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </Field>
  );
}

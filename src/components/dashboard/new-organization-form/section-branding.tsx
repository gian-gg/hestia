"use client";

import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, ImageUploadIcon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

import type { ImageItem } from "./types";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_LABEL = "5MB";

type SectionBrandingProps = {
  icon: ImageItem | null;
  banner: ImageItem | null;
  onIconChange: (file: File) => void;
  onClearIcon: () => void;
  onBannerChange: (file: File) => void;
  onClearBanner: () => void;
};

export function SectionBranding({
  icon,
  banner,
  onIconChange,
  onClearIcon,
  onBannerChange,
  onClearBanner,
}: SectionBrandingProps) {
  const iconInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [iconError, setIconError] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<string | null>(null);

  function handleSelected(
    file: File,
    accept: (file: File) => void,
    setError: (msg: string | null) => void,
  ) {
    if (file.size > MAX_IMAGE_BYTES) {
      setError(`File is too large. Max ${MAX_IMAGE_LABEL}.`);
      return;
    }
    setError(null);
    accept(file);
  }

  return (
    <FieldSet>
      <FieldLegend>Branding</FieldLegend>
      <FieldDescription className="-mt-1.5">
        A square icon and a wide banner that represent your organization.
      </FieldDescription>

      <FieldGroup className="mt-4">
        <Field>
          <FieldLabel>Organization icon</FieldLabel>
          <FieldDescription>
            Square (1:1). Used on cards and avatars.
          </FieldDescription>
          <input
            ref={iconInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleSelected(file, onIconChange, setIconError);
              event.target.value = "";
            }}
          />
          <div>
            {icon ? (
              <div className="relative size-24 overflow-hidden border border-input">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={icon.url}
                  alt="Icon preview"
                  className="aspect-square w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1 bg-gradient-to-t from-black/70 to-transparent px-1.5 py-1">
                  <button
                    type="button"
                    aria-label="Replace organization icon"
                    className="flex size-5 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white/35"
                    onClick={() => iconInputRef.current?.click()}
                  >
                    <HugeiconsIcon
                      icon={ImageUploadIcon}
                      size={11}
                      strokeWidth={2}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove organization icon"
                    className="flex size-5 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white/35"
                    onClick={onClearIcon}
                  >
                    <HugeiconsIcon
                      icon={Cancel01Icon}
                      size={11}
                      strokeWidth={2.2}
                    />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => iconInputRef.current?.click()}
                className="border-input hover:border-primary/40 hover:bg-primary/5 focus-visible:border-ring focus-visible:ring-ring/50 flex size-24 flex-none flex-col items-center justify-center gap-0.5 self-start border border-dashed bg-background/40 text-muted-foreground transition-colors outline-none focus-visible:ring-1"
              >
                <HugeiconsIcon
                  icon={ImageUploadIcon}
                  size={20}
                  strokeWidth={1.6}
                />
                <span className="text-[11px] font-medium">Upload</span>
              </button>
            )}
          </div>
          {iconError && (
            <p role="alert" className="text-xs text-destructive">
              {iconError}
            </p>
          )}
        </Field>

        <Field>
          <FieldLabel>Organization banner</FieldLabel>
          <FieldDescription>
            Wide (820×312). Shown on your organization page header.
          </FieldDescription>
          <input
            ref={bannerInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleSelected(file, onBannerChange, setBannerError);
              event.target.value = "";
            }}
          />
          {banner ? (
            <div className="relative overflow-hidden border border-input">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={banner.url}
                alt="Banner preview"
                className="aspect-[820/312] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 py-2 text-[11px] text-white">
                <span className="truncate">{banner.file.name}</span>
                <div className="flex shrink-0 gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 bg-white/15 px-2 text-white hover:bg-white/25 hover:text-white"
                    onClick={() => bannerInputRef.current?.click()}
                  >
                    Replace
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-7 bg-white/15 text-white hover:bg-white/25 hover:text-white"
                    onClick={onClearBanner}
                    aria-label="Remove organization banner"
                  >
                    <HugeiconsIcon
                      icon={Cancel01Icon}
                      size={14}
                      strokeWidth={2.2}
                    />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="border-input hover:border-primary/40 hover:bg-primary/5 focus-visible:border-ring focus-visible:ring-ring/50 flex aspect-[820/312] w-full flex-col items-center justify-center gap-2 border border-dashed bg-background/40 text-muted-foreground transition-colors outline-none focus-visible:ring-1"
            >
              <HugeiconsIcon
                icon={ImageUploadIcon}
                size={22}
                strokeWidth={1.6}
              />
              <span className="text-xs font-medium">
                Click to upload banner
              </span>
              <span className="text-[11px]">PNG or JPEG · up to 5MB</span>
            </button>
          )}
          {bannerError && (
            <p role="alert" className="text-xs text-destructive">
              {bannerError}
            </p>
          )}
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

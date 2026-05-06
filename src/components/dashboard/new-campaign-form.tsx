"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft02Icon,
  Cancel01Icon,
  Image01Icon,
  ImageUploadIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  DONATION_CATEGORIES,
  type DonationCategory,
  type DonationStatus,
} from "@/constants/campaigns";
import { cn } from "@/lib/utils";

type BreakdownRow = {
  id: string;
  label: string;
  amount: string;
};

type ImageItem = {
  id: string;
  file: File;
  url: string;
};

function newImage(file: File): ImageItem {
  return {
    id: `img-${Math.random().toString(36).slice(2, 9)}`,
    file,
    url: URL.createObjectURL(file),
  };
}

const CATEGORY_OPTIONS = DONATION_CATEGORIES.filter(
  (c): c is Exclude<DonationCategory, "All"> => c !== "All",
);

const STATUS_OPTIONS: readonly { value: DonationStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "urgent", label: "Urgent" },
  { value: "completed", label: "Completed" },
] as const;

const PHP = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

function newRow(): BreakdownRow {
  return {
    id: `row-${Math.random().toString(36).slice(2, 9)}`,
    label: "",
    amount: "",
  };
}

export function NewCampaignForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] =
    useState<Exclude<DonationCategory, "All">>("Education");
  const [status, setStatus] = useState<DonationStatus>("active");
  const [targetAmount, setTargetAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [breakdown, setBreakdown] = useState<readonly BreakdownRow[]>([
    newRow(),
  ]);
  const [cover, setCover] = useState<ImageItem | null>(null);
  const [gallery, setGallery] = useState<readonly ImageItem[]>([]);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (cover) URL.revokeObjectURL(cover.url);
      gallery.forEach((img) => URL.revokeObjectURL(img.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onCoverChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (cover) URL.revokeObjectURL(cover.url);
    setCover(newImage(file));
    event.target.value = "";
  }

  function clearCover() {
    if (cover) URL.revokeObjectURL(cover.url);
    setCover(null);
  }

  function onGalleryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setGallery((prev) => [...prev, ...files.map(newImage)]);
    event.target.value = "";
  }

  function removeGalleryImage(id: string) {
    setGallery((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((img) => img.id !== id);
    });
  }

  const breakdownTotal = useMemo(
    () =>
      breakdown.reduce((sum, row) => {
        const n = Number(row.amount);
        return sum + (Number.isFinite(n) ? n : 0);
      }, 0),
    [breakdown],
  );

  const target = Number(targetAmount);
  const targetMismatch =
    Number.isFinite(target) && target > 0 && breakdownTotal !== target;

  function updateRow(id: string, patch: Partial<BreakdownRow>) {
    setBreakdown((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  function addRow() {
    setBreakdown((rows) => [...rows, newRow()]);
  }

  function removeRow(id: string) {
    setBreakdown((rows) =>
      rows.length === 1 ? rows : rows.filter((row) => row.id !== id),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      title,
      description: shortDescription,
      longDescription,
      location,
      category,
      status,
      targetAmount: Number(targetAmount) || 0,
      daysLeft: Number(duration) || 0,
      breakdown: breakdown
        .filter((row) => row.label.trim() && row.amount)
        .map((row) => ({
          label: row.label.trim(),
          amount: Number(row.amount) || 0,
        })),
      cover: cover?.file.name ?? null,
      gallery: gallery.map((img) => img.file.name),
    };
    console.log("[NewCampaignForm] submit", payload);
    router.push("/app/my-campaigns");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Link href="/app/my-campaigns">
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2.2} />
            Back to My Campaigns
          </Link>
        </Button>
      </div>

      <Card className="gap-0 p-5 sm:p-7">
        <FieldGroup className="gap-8">
          {/* Basics */}
          <FieldSet>
            <FieldLegend>Basics</FieldLegend>
            <FieldDescription className="-mt-1.5">
              Headline copy that appears on campaign cards and the public page.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="title">Title</FieldLabel>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Barangay Rosario School Supplies Drive"
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="short-description">
                  Short description
                </FieldLabel>
                <Textarea
                  id="short-description"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  rows={2}
                  placeholder="One- or two-line summary shown on the campaign card."
                  required
                />
                <FieldDescription>
                  Shown on cards and previews — keep it under ~160 characters.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="long-description">
                  Long description
                </FieldLabel>
                <Textarea
                  id="long-description"
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  rows={6}
                  placeholder="Tell donors who this helps, what their contribution funds, and how proof will be shared."
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="location">Location</FieldLabel>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Brgy. Rosario, Cavite"
                  required
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <Separator />

          {/* Media */}
          <FieldSet>
            <FieldLegend>Media</FieldLegend>
            <FieldDescription className="-mt-1.5">
              A cover image and supporting photos. Recommended cover ratio 16:9,
              JPEG or PNG.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel>Cover image</FieldLabel>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={onCoverChange}
                />
                {cover ? (
                  <div className="relative overflow-hidden border border-input">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover.url}
                      alt="Cover preview"
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 py-2 text-[11px] text-white">
                      <span className="truncate">{cover.file.name}</span>
                      <div className="flex shrink-0 gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-7 bg-white/15 px-2 text-white hover:bg-white/25 hover:text-white"
                          onClick={() => coverInputRef.current?.click()}
                        >
                          Replace
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-7 bg-white/15 text-white hover:bg-white/25 hover:text-white"
                          onClick={clearCover}
                          aria-label="Remove cover image"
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
                    onClick={() => coverInputRef.current?.click()}
                    className="group/upload border-input hover:border-primary/40 hover:bg-primary/5 focus-visible:border-ring focus-visible:ring-ring/50 flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 border border-dashed bg-background/40 text-muted-foreground transition-colors outline-none focus-visible:ring-1"
                  >
                    <HugeiconsIcon
                      icon={ImageUploadIcon}
                      size={22}
                      strokeWidth={1.6}
                    />
                    <span className="text-xs font-medium">
                      Click to upload cover image
                    </span>
                    <span className="text-[11px]">PNG or JPEG · up to 5MB</span>
                  </button>
                )}
              </Field>

              <Field>
                <FieldLabel>Gallery</FieldLabel>
                <FieldDescription>
                  Optional. Add photos of the community, beneficiaries, or prior
                  work.
                </FieldDescription>
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={onGalleryChange}
                />
                <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {gallery.map((img) => (
                    <div
                      key={img.id}
                      className="group/thumb relative overflow-hidden border border-input"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.file.name}
                        className="aspect-square w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(img.id)}
                        aria-label={`Remove ${img.file.name}`}
                        className="absolute right-1 top-1 flex size-6 items-center justify-center bg-black/55 text-white opacity-0 transition-opacity group-hover/thumb:opacity-100 focus-visible:opacity-100"
                      >
                        <HugeiconsIcon
                          icon={Cancel01Icon}
                          size={12}
                          strokeWidth={2.2}
                        />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="border-input hover:border-primary/40 hover:bg-primary/5 focus-visible:border-ring focus-visible:ring-ring/50 flex aspect-square flex-col items-center justify-center gap-1.5 border border-dashed bg-background/40 text-muted-foreground transition-colors outline-none focus-visible:ring-1"
                  >
                    <HugeiconsIcon
                      icon={Image01Icon}
                      size={18}
                      strokeWidth={1.6}
                    />
                    <span className="text-[11px] font-medium">Add photos</span>
                  </button>
                </div>
              </Field>
            </FieldGroup>
          </FieldSet>

          <Separator />

          {/* Goal & timeline */}
          <FieldSet>
            <FieldLegend>Goal & timeline</FieldLegend>
            <FieldDescription className="-mt-1.5">
              How much you need and how long the campaign runs.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <Select
                    value={category}
                    onValueChange={(v) =>
                      setCategory(v as Exclude<DonationCategory, "All">)
                    }
                  >
                    <SelectTrigger id="category" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORY_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="status">Status</FieldLabel>
                  <Select
                    value={status}
                    onValueChange={(v) => setStatus(v as DonationStatus)}
                  >
                    <SelectTrigger id="status" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="target-amount">
                    Target amount (PHP)
                  </FieldLabel>
                  <Input
                    id="target-amount"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={500}
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    placeholder="85000"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="duration">Duration (days)</FieldLabel>
                  <Input
                    id="duration"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="14"
                    required
                  />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          <Separator />

          {/* Breakdown */}
          <FieldSet>
            <FieldLegend>Fund breakdown</FieldLegend>
            <FieldDescription className="-mt-1.5">
              Itemize how donations will be spent. Helps build donor trust.
            </FieldDescription>

            <div className="mt-4 flex flex-col gap-3">
              {breakdown.map((row, index) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_12rem_auto] sm:items-start"
                >
                  <Input
                    aria-label={`Breakdown line ${index + 1} label`}
                    value={row.label}
                    onChange={(e) =>
                      updateRow(row.id, { label: e.target.value })
                    }
                    placeholder="School bags"
                  />
                  <Input
                    aria-label={`Breakdown line ${index + 1} amount`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={100}
                    value={row.amount}
                    onChange={(e) =>
                      updateRow(row.id, { amount: e.target.value })
                    }
                    placeholder="30000"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeRow(row.id)}
                    disabled={breakdown.length === 1}
                    aria-label={`Remove breakdown line ${index + 1}`}
                  >
                    <HugeiconsIcon
                      icon={Cancel01Icon}
                      size={14}
                      strokeWidth={2.2}
                    />
                  </Button>
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={addRow}
                >
                  <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
                  Add line item
                </Button>

                <p
                  className={cn(
                    "text-xs",
                    targetMismatch
                      ? "text-destructive"
                      : "text-muted-foreground",
                  )}
                >
                  Total allocated:{" "}
                  <span className="font-medium text-foreground">
                    {PHP.format(breakdownTotal)}
                  </span>
                  {targetMismatch && (
                    <span className="ml-2">(target {PHP.format(target)})</span>
                  )}
                </p>
              </div>
            </div>
          </FieldSet>
        </FieldGroup>
      </Card>

      <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button asChild variant="ghost">
          <Link href="/app/my-campaigns">Cancel</Link>
        </Button>
        <Button type="submit" className="px-5">
          Create campaign
        </Button>
      </div>
    </form>
  );
}

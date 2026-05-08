"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { Textarea } from "@/components/ui/textarea";

import { createOrganization } from "@/app/app/new-organization/actions";

import { SectionBranding } from "./section-branding";
import { newImage, type ImageItem } from "./types";

const BIO_MAX = 500;

function isValidUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function NewOrganizationForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [name, setName] = useState("");
  const [icon, setIcon] = useState<ImageItem | null>(null);
  const [banner, setBanner] = useState<ImageItem | null>(null);
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [facebook, setFacebook] = useState("");
  const [twitterX, setTwitterX] = useState("");
  const [instagram, setInstagram] = useState("");

  useEffect(() => {
    return () => {
      if (icon) URL.revokeObjectURL(icon.url);
      if (banner) URL.revokeObjectURL(banner.url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleIconChange(file: File) {
    if (icon) URL.revokeObjectURL(icon.url);
    setIcon(newImage(file));
  }

  function clearIcon() {
    if (icon) URL.revokeObjectURL(icon.url);
    setIcon(null);
  }

  function handleBannerChange(file: File) {
    if (banner) URL.revokeObjectURL(banner.url);
    setBanner(newImage(file));
  }

  function clearBanner() {
    if (banner) URL.revokeObjectURL(banner.url);
    setBanner(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setSubmitError("Organization name is required.");
      return;
    }

    if (!icon) {
      setSubmitError("Organization icon is required.");
      return;
    }

    if (!banner) {
      setSubmitError("Organization banner is required.");
      return;
    }

    const socials = { website, facebook, twitterX, instagram };
    for (const [key, value] of Object.entries(socials)) {
      if (!isValidUrl(value.trim())) {
        setSubmitError(`${key} must be a valid http(s) URL.`);
        return;
      }
    }

    setSubmitError(null);
    setConfirmOpen(true);
  }

  function handleConfirm() {
    if (!icon || !banner) return;

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("bio", bio.trim());
    formData.append("website", website.trim());
    formData.append("facebook", facebook.trim());
    formData.append("twitterX", twitterX.trim());
    formData.append("instagram", instagram.trim());
    formData.append("icon", icon.file);
    formData.append("banner", banner.file);

    setConfirmOpen(false);
    startTransition(async () => {
      try {
        await createOrganization(formData);
        router.push("/app/my-campaigns");
      } catch (error) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "Failed to create organization.",
        );
      }
    });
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
          <FieldSet>
            <FieldLegend>Identity</FieldLegend>
            <FieldDescription className="-mt-1.5">
              The name supporters will see across campaigns and your public
              profile.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="org-name">Organization name</FieldLabel>
                <Input
                  id="org-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Hestia Foundation"
                  required
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <SectionBranding
            icon={icon}
            banner={banner}
            onIconChange={handleIconChange}
            onClearIcon={clearIcon}
            onBannerChange={handleBannerChange}
            onClearBanner={clearBanner}
          />

          <FieldSet>
            <FieldLegend>About</FieldLegend>
            <FieldDescription className="-mt-1.5">
              A short bio for your organization page. Explain your mission and
              the people you serve.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="org-bio">Bio</FieldLabel>
                <Textarea
                  id="org-bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value.slice(0, BIO_MAX))}
                  rows={5}
                  placeholder="Tell donors who you are, what you do, and where you work."
                />
                <FieldDescription>
                  {bio.length} / {BIO_MAX}
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Socials &amp; links</FieldLegend>
            <FieldDescription className="-mt-1.5">
              Optional. Help donors verify and follow your organization.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="org-website">Website</FieldLabel>
                <Input
                  id="org-website"
                  type="url"
                  inputMode="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourorg.org"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="org-facebook">Facebook</FieldLabel>
                <Input
                  id="org-facebook"
                  type="url"
                  inputMode="url"
                  value={facebook}
                  onChange={(e) => setFacebook(e.target.value)}
                  placeholder="https://facebook.com/yourorg"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="org-twitter">Twitter / X</FieldLabel>
                <Input
                  id="org-twitter"
                  type="url"
                  inputMode="url"
                  value={twitterX}
                  onChange={(e) => setTwitterX(e.target.value)}
                  placeholder="https://x.com/yourorg"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="org-instagram">Instagram</FieldLabel>
                <Input
                  id="org-instagram"
                  type="url"
                  inputMode="url"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="https://instagram.com/yourorg"
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet aria-disabled className="opacity-60">
            <FieldLegend className="flex items-center gap-2">
              <span>Other organizers</span>
              <span className="rounded-none border border-border/60 px-1.5 py-0.5 text-[10px] font-medium tracking-[0.18em] uppercase text-muted-foreground">
                Coming soon
              </span>
            </FieldLegend>
            <FieldDescription className="-mt-1.5">
              Invite teammates to co-manage this organization. Out of scope for
              the MVP.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="org-invite">Invite by email</FieldLabel>
                <div className="flex gap-2">
                  <Input
                    id="org-invite"
                    type="email"
                    placeholder="teammate@email.com"
                    disabled
                  />
                  <Button type="button" disabled>
                    Add
                  </Button>
                </div>
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </Card>

      {submitError && (
        <p
          role="alert"
          className="mt-4 border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive"
        >
          {submitError}
        </p>
      )}

      <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button asChild variant="ghost">
          <Link href="/app/my-campaigns">Cancel</Link>
        </Button>
        <Button type="submit" className="px-5" disabled={isPending}>
          {isPending ? "Creating…" : "Create organization"}
        </Button>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Create this organization?</AlertDialogTitle>
            <AlertDialogDescription>
              {`"${name.trim()}" will be created with verification status pending. You can submit verification documents to launch live campaigns.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                handleConfirm();
              }}
              disabled={isPending}
            >
              {isPending ? "Creating…" : "Create organization"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}

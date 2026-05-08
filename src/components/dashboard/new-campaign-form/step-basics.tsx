"use client";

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

type StepBasicsProps = {
  title: string;
  shortDescription: string;
  longDescription: string;
  location: string;
  onTitleChange: (value: string) => void;
  onShortDescriptionChange: (value: string) => void;
  onLongDescriptionChange: (value: string) => void;
  onLocationChange: (value: string) => void;
};

export function StepBasics({
  title,
  shortDescription,
  longDescription,
  location,
  onTitleChange,
  onShortDescriptionChange,
  onLongDescriptionChange,
  onLocationChange,
}: StepBasicsProps) {
  return (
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
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Campaign title"
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="short-description">Short description</FieldLabel>
          <Textarea
            id="short-description"
            value={shortDescription}
            onChange={(e) => onShortDescriptionChange(e.target.value)}
            rows={2}
            placeholder="Brief summary"
            required
          />
          <FieldDescription>
            Shown on cards and previews — keep it under ~160 characters.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="long-description">Long description</FieldLabel>
          <Textarea
            id="long-description"
            value={longDescription}
            onChange={(e) => onLongDescriptionChange(e.target.value)}
            rows={6}
            placeholder="Tell donors the full story"
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="location">Location</FieldLabel>
          <Input
            id="location"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="City, Province"
            required
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

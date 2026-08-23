"use client";

import { Input, Textarea } from "@/components/ui/input";
import { Field } from "./field";
import type { PersonalForm } from "./personal-form";

interface ConsultantPracticeStepProps {
  form: PersonalForm;
  onChange: (patch: Partial<PersonalForm>) => void;
}

/** The practice side of a consultant's profile — this is what students see. */
export function ConsultantPracticeStep({ form, onChange }: ConsultantPracticeStepProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Agency or company" htmlFor="agencyName" optional>
        <Input
          id="agencyName"
          value={form.agencyName}
          onChange={(e) => onChange({ agencyName: e.target.value })}
          placeholder="Horizon Education Consultants"
        />
      </Field>

      <Field
        label="Title"
        htmlFor="title"
        optional
        hint="Defaults to “Study Abroad Consultant”."
      >
        <Input
          id="title"
          value={form.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Senior Study Abroad Consultant"
        />
      </Field>

      <Field label="Years of experience" htmlFor="yearsOfExperience" optional>
        <Input
          id="yearsOfExperience"
          type="number"
          min={0}
          max={60}
          value={form.yearsOfExperience}
          onChange={(e) => onChange({ yearsOfExperience: e.target.value })}
          placeholder="7"
        />
      </Field>

      <Field
        label="Licence / registration number"
        htmlFor="licenseNumber"
        optional
        hint="Where your regulator issues one."
      >
        <Input
          id="licenseNumber"
          value={form.licenseNumber}
          onChange={(e) => onChange({ licenseNumber: e.target.value })}
          placeholder="REG-2019-4471"
        />
      </Field>

      <Field label="Website" htmlFor="websiteUrl" optional>
        <Input
          id="websiteUrl"
          value={form.websiteUrl}
          onChange={(e) => onChange({ websiteUrl: e.target.value })}
          placeholder="https://your-agency.pk"
        />
      </Field>

      <Field label="Office address" htmlFor="officeAddress" optional>
        <Input
          id="officeAddress"
          value={form.officeAddress}
          onChange={(e) => onChange({ officeAddress: e.target.value })}
          placeholder="Street, area, city"
        />
      </Field>

      <Field
        label="Short bio"
        htmlFor="bio"
        optional
        hint="Students read this when choosing a consultant."
        className="sm:col-span-2"
      >
        <Textarea
          id="bio"
          rows={4}
          value={form.bio}
          onChange={(e) => onChange({ bio: e.target.value })}
          placeholder="Helping students navigate UK and Canadian admissions since 2016…"
        />
      </Field>
    </div>
  );
}

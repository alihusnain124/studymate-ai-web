"use client";

import { AvatarPicker } from "@/components/avatar-picker";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Gender, GENDER_LABELS, MaritalStatus, MARITAL_STATUS_LABELS } from "@/types";
import { Field } from "./field";
import type { PersonalForm } from "./personal-form";

interface PersonalDetailsStepProps {
  form: PersonalForm;
  onChange: (patch: Partial<PersonalForm>) => void;
  avatar: File | null;
  onAvatarChange: (file: File | null) => void;
  currentAvatarUrl?: string | null;
  isConsultant?: boolean;
}

/** Who you are: picture, name, parentage, date of birth and a contact number. */
export function PersonalDetailsStep({
  form,
  onChange,
  avatar,
  onAvatarChange,
  currentAvatarUrl,
  isConsultant,
}: PersonalDetailsStepProps) {
  return (
    <div className="flex flex-col gap-5">
      <AvatarPicker file={avatar} onChange={onAvatarChange} currentUrl={currentAvatarUrl} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName">
          <Input
            id="fullName"
            value={form.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            placeholder="As printed on your CNIC"
          />
        </Field>

        <Field label="Father's name" htmlFor="fatherName">
          <Input
            id="fatherName"
            value={form.fatherName}
            onChange={(e) => onChange({ fatherName: e.target.value })}
            placeholder="Father's full name"
          />
        </Field>

        {!isConsultant && (
          <Field label="Mother's name" htmlFor="motherName" optional>
            <Input
              id="motherName"
              value={form.motherName}
              onChange={(e) => onChange({ motherName: e.target.value })}
              placeholder="Mother's full name"
            />
          </Field>
        )}

        <Field label="Gender" optional>
          <Select value={form.gender} onChange={(e) => onChange({ gender: e.target.value })}>
            <option value="">Select…</option>
            {Object.values(Gender).map((gender) => (
              <option key={gender} value={gender}>
                {GENDER_LABELS[gender]}
              </option>
            ))}
          </Select>
        </Field>

        {!isConsultant && (
          <Field label="Marital status" optional>
            <Select
              value={form.maritalStatus}
              onChange={(e) => onChange({ maritalStatus: e.target.value })}
            >
              <option value="">Select…</option>
              {Object.values(MaritalStatus).map((status) => (
                <option key={status} value={status}>
                  {MARITAL_STATUS_LABELS[status]}
                </option>
              ))}
            </Select>
          </Field>
        )}

        <Field label="Date of birth" htmlFor="dateOfBirth">
          <DatePicker
            id="dateOfBirth"
            value={form.dateOfBirth}
            onChange={(e) => onChange({ dateOfBirth: e.target.value })}
            placeholder="Select your date of birth…"
          />
        </Field>

        <Field label="Phone" htmlFor="phone">
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+92 300 1234567"
          />
        </Field>
      </div>
    </div>
  );
}

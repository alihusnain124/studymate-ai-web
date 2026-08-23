"use client";

import { DatePicker } from "@/components/ui/date-picker";
import { Input, Textarea } from "@/components/ui/input";
import { Field } from "./field";
import type { PersonalForm } from "./personal-form";

interface IdentityStepProps {
  form: PersonalForm;
  onChange: (patch: Partial<PersonalForm>) => void;
  isConsultant?: boolean;
}

/**
 * Identity documents and where you live. Only the CNIC is required — a
 * passport often doesn't exist yet at this stage of an application.
 */
export function IdentityStep({ form, onChange, isConsultant }: IdentityStepProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field
        label="CNIC"
        htmlFor="cnic"
        hint="13 digits — dashes optional."
        className="sm:col-span-2"
      >
        <Input
          id="cnic"
          inputMode="numeric"
          value={form.cnic}
          onChange={(e) => onChange({ cnic: e.target.value })}
          placeholder="35202-1234567-1"
        />
      </Field>

      <Field label="Passport number" htmlFor="passportNumber" optional>
        <Input
          id="passportNumber"
          value={form.passportNumber}
          onChange={(e) => onChange({ passportNumber: e.target.value })}
          placeholder="AB1234567"
        />
      </Field>

      {!isConsultant && (
        <Field label="Passport expiry" htmlFor="passportExpiry" optional>
          <DatePicker
            id="passportExpiry"
            value={form.passportExpiry}
            onChange={(e) => onChange({ passportExpiry: e.target.value })}
            placeholder="Select expiry date…"
          />
        </Field>
      )}

      <Field label="Nationality" htmlFor="nationality" optional>
        <Input
          id="nationality"
          value={form.nationality}
          onChange={(e) => onChange({ nationality: e.target.value })}
          placeholder="Pakistani"
        />
      </Field>

      <Field label="City" htmlFor="city" optional>
        <Input
          id="city"
          value={form.city}
          onChange={(e) => onChange({ city: e.target.value })}
          placeholder="Lahore"
        />
      </Field>

      {!isConsultant && (
        <>
          <Field label="Home address" htmlFor="address" optional className="sm:col-span-2">
            <Textarea
              id="address"
              rows={2}
              value={form.address}
              onChange={(e) => onChange({ address: e.target.value })}
              placeholder="Street, area, city"
            />
          </Field>

          <Field
            label="Highest qualification"
            htmlFor="highestQualification"
            optional
            className="sm:col-span-2"
          >
            <Input
              id="highestQualification"
              value={form.highestQualification}
              onChange={(e) => onChange({ highestQualification: e.target.value })}
              placeholder="FSc Pre-Engineering, BS Computer Science…"
            />
          </Field>

          <Field label="Emergency contact" htmlFor="emergencyContactName" optional>
            <Input
              id="emergencyContactName"
              value={form.emergencyContactName}
              onChange={(e) => onChange({ emergencyContactName: e.target.value })}
              placeholder="Name"
            />
          </Field>

          <Field label="Emergency contact phone" htmlFor="emergencyContactPhone" optional>
            <Input
              id="emergencyContactPhone"
              type="tel"
              value={form.emergencyContactPhone}
              onChange={(e) => onChange({ emergencyContactPhone: e.target.value })}
              placeholder="+92 300 1234567"
            />
          </Field>
        </>
      )}
    </div>
  );
}

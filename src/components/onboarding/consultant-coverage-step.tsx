"use client";

import { Check } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { Country } from "@/types";

interface ConsultantCoverageStepProps {
  countries: Country[];
  value: string[];
  onToggle: (countryId: string) => void;
  loading?: boolean;
}

/** Which destinations this consultant handles — students filter on these. */
export function ConsultantCoverageStep({
  countries,
  value,
  onToggle,
  loading,
}: ConsultantCoverageStepProps) {
  if (loading && countries.length === 0) {
    return <Spinner className="mx-auto size-6" />;
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {countries.map((country) => {
        const selected = value.includes(country.id);
        return (
          <button
            key={country.id}
            type="button"
            onClick={() => onToggle(country.id)}
            aria-pressed={selected}
            className={cn(
              "flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
              selected
                ? "border-foreground bg-secondary/60"
                : "border-border text-muted-foreground hover:border-border-strong",
            )}
          >
            <span aria-hidden>{country.flagEmoji}</span>
            <span className="flex-1 truncate">{country.name}</span>
            {selected && <Check className="size-3.5 shrink-0" />}
          </button>
        );
      })}
    </div>
  );
}

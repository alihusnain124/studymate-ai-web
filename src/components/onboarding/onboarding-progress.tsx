import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OnboardingProgressProps {
  steps: readonly string[];
  currentStep: number;
}

export function OnboardingProgress({ steps, currentStep }: OnboardingProgressProps) {
  return (
    <div className="mb-8 flex items-center justify-center gap-2">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className={cn(
              "flex size-7 items-center justify-center rounded-full text-xs font-semibold transition-colors",
              i < currentStep
                ? "bg-success text-white"
                : i === currentStep
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground",
            )}
          >
            {i < currentStep ? <Check className="size-3.5" /> : i + 1}
          </div>
          {i < steps.length - 1 && (
            <div className={cn("h-px w-6", i < currentStep ? "bg-success" : "bg-border")} />
          )}
        </div>
      ))}
    </div>
  );
}

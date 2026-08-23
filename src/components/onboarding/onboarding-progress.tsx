import { cn } from "@/lib/utils";

/**
 * A hairline step rail — numbered, with the current step named. Reads as a
 * progress indicator without becoming decoration.
 */
export function OnboardingProgress({
  steps,
  currentStep,
}: {
  steps: readonly string[];
  currentStep: number;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-baseline justify-between">
        <p className="eyebrow">
          Step {currentStep + 1} of {steps.length}
        </p>
        <p className="text-[13px] text-muted-foreground">{steps[currentStep]}</p>
      </div>
      <div className="mt-3 flex gap-1.5">
        {steps.map((label, index) => (
          <span
            key={label}
            className={cn(
              "h-0.5 flex-1 rounded-full transition-colors duration-300",
              index < currentStep
                ? "bg-accent"
                : index === currentStep
                  ? "bg-foreground"
                  : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}

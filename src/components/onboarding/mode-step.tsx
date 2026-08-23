import { Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export type OnboardingMode = "self" | "consultant";

interface OnboardingModeStepProps {
  value: OnboardingMode | "";
  onSelect: (mode: OnboardingMode) => void;
}

const OPTIONS: {
  mode: OnboardingMode;
  icon: typeof Sparkles;
  title: string;
  description: string;
}[] = [
  {
    mode: "self",
    icon: Sparkles,
    title: "Manage it myself",
    description:
      "I'll prepare my application and documents independently with help from the AI assistant.",
  },
  {
    mode: "consultant",
    icon: Users,
    title: "Work with a consultant",
    description: "I'd like a study-abroad consultant to help me manage my application.",
  },
];

export function OnboardingModeStep({ value, onSelect }: OnboardingModeStepProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {OPTIONS.map(({ mode, icon: Icon, title, description }) => (
        <button
          key={mode}
          type="button"
          onClick={() => onSelect(mode)}
          className={cn(
            "flex flex-col items-start gap-3 rounded-xl border p-5 text-left transition-colors",
            value === mode
              ? "border-foreground bg-secondary/60"
              : "border-border hover:border-border-strong",
          )}
        >
          <Icon
            className={cn(
              "size-4.5",
              value === mode ? "text-foreground" : "text-muted-foreground",
            )}
          />
          <div>
            <p className="text-sm font-medium">{title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

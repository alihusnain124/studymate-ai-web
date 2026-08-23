import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** One labelled control in an onboarding form, with an optional hint below. */
export function Field({
  label,
  htmlFor,
  optional,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  optional?: boolean;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} className="flex items-baseline gap-2">
        {label}
        {optional && <span className="text-[11px] font-normal text-muted-foreground">Optional</span>}
      </Label>
      {children}
      {hint && <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>}
    </div>
  );
}

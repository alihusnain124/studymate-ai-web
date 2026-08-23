import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Metric tile. Deliberately flat — the number carries the emphasis, the
 * hairline carries the structure.
 */
function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-5", className)}>
      <div className="flex items-center gap-2">
        <Icon className="size-3.5 text-muted-foreground" />
        <span className="eyebrow">{label}</span>
      </div>
      <p className="mt-3 font-display text-3xl leading-none tabular-nums">{value}</p>
      {hint && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{hint}</p>}
    </div>
  );
}

export { StatCard };

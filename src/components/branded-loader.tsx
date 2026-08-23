import { cn } from "@/lib/utils";

export function BrandedLoader({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <span className="font-display text-2xl tracking-tight">StudyMate</span>
      <span className="h-px w-24 overflow-hidden bg-border">
        <span className="skeleton block h-full w-full" />
      </span>
    </div>
  );
}

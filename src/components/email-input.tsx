import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function EmailInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <div className="relative">
      <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input type="email" className={cn("pl-10", className)} {...props} />
    </div>
  );
}

import { API_ORIGIN } from "@/lib/axios";
import { cn } from "@/lib/utils";

/** Falls back to initials on a flat surface — no generic person glyph. */
export function UserAvatar({
  avatarUrl,
  fullName,
  className,
}: {
  avatarUrl?: string | null;
  fullName?: string;
  className?: string;
}) {
  if (avatarUrl) {
    // eslint-disable-next-line @next/next/no-img-element -- locally-uploaded, non-optimizable avatar
    return (
      <img
        src={`${API_ORIGIN}${avatarUrl}`}
        alt=""
        className={cn("size-9 rounded-full border border-border object-cover", className)}
      />
    );
  }

  const initials = (fullName ?? "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <span
      className={cn(
        "flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-[11px] font-medium text-secondary-foreground",
        className,
      )}
    >
      {initials || "—"}
    </span>
  );
}

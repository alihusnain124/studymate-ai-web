"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, X } from "lucide-react";
import { toast } from "sonner";
import { API_ORIGIN } from "@/lib/axios";
import { cn } from "@/lib/utils";

const AVATAR_MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = ["image/png", "image/jpeg"];

interface AvatarPickerProps {
  /** The newly picked file, if any — owned by the parent so it can be uploaded. */
  file: File | null;
  onChange: (file: File | null) => void;
  /** Already-saved picture, shown until a new file is picked. */
  currentUrl?: string | null;
  className?: string;
}

/**
 * Picks and previews a profile picture. Collected during onboarding rather
 * than at sign-up, so the account exists by the time it's uploaded.
 */
export function AvatarPicker({ file, onChange, currentUrl, className }: AvatarPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const shown = preview ?? (currentUrl ? `${API_ORIGIN}${currentUrl}` : null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;

    if (!ALLOWED_AVATAR_TYPES.includes(picked.type)) {
      toast.error("Profile picture must be a PNG or JPEG image");
      return;
    }
    if (picked.size > AVATAR_MAX_SIZE_BYTES) {
      toast.error("Profile picture must be 5MB or smaller");
      return;
    }
    onChange(picked);
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="relative">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex size-16 items-center justify-center overflow-hidden rounded-full border border-dashed border-border-strong bg-surface text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element -- object-URL preview / locally-uploaded avatar
            <img src={shown} alt="" className="size-full object-cover" />
          ) : (
            <Camera className="size-5" />
          )}
        </button>
        {file && (
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove selected picture"
            className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-destructive"
          >
            <X className="size-3" />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleChange}
        className="hidden"
      />
      <p className="text-xs leading-relaxed text-muted-foreground">
        Profile picture
        <br />
        PNG or JPEG, up to 5MB. Optional.
      </p>
    </div>
  );
}

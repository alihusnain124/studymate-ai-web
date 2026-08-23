"use client";

import { useEffect, useState } from "react";
import { BrandedLoader } from "@/components/branded-loader";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";

/** Branded loading screen shown over the app until the auth bootstrap
 * (silent session refresh) resolves on every fresh page load. */
export function SplashScreen() {
  const initialized = useAppSelector((state) => state.auth.initialized);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (!initialized) return;
    const timeout = setTimeout(() => setMounted(false), 500);
    return () => clearTimeout(timeout);
  }, [initialized]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden={initialized}
      className={cn(
        "fixed inset-0 z-100 flex items-center justify-center bg-background transition-opacity duration-500",
        initialized ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <BrandedLoader />
    </div>
  );
}

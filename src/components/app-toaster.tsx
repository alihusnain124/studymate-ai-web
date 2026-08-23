"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { Toaster } from "sonner";
import { readTheme, type Theme } from "@/lib/theme";

/**
 * Toasts are drawn on the popover surface with a colored leading icon and a
 * matching left edge, so severity reads at a glance without tinting the whole
 * card. Follows the document theme.
 */
export function AppToaster() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(readTheme());

    // The toggle flips a class on <html> — mirror it so sonner re-themes too.
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      offset={20}
      gap={10}
      duration={4500}
      closeButton
      icons={{
        success: <CheckCircle2 className="size-4.5 text-success" />,
        error: <XCircle className="size-4.5 text-destructive" />,
        warning: <AlertTriangle className="size-4.5 text-warning" />,
        info: <Info className="size-4.5 text-foreground" />,
        loading: (
          <span className="size-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
        ),
      }}
      toastOptions={{
        classNames: {
          toast:
            "group !w-full !items-start !gap-3 !overflow-hidden !rounded-lg !border !border-border-strong !bg-popover !px-4 !py-3.5 !text-popover-foreground !font-sans before:absolute before:inset-y-0 before:left-0 before:w-[3px]",
          title: "!text-sm !font-semibold !leading-snug",
          description: "!mt-0.5 !text-xs !leading-relaxed !text-muted-foreground",
          icon: "!mt-0.5",
          actionButton:
            "!h-8 !rounded-md !bg-primary !px-3 !text-xs !font-medium !text-primary-foreground",
          cancelButton:
            "!h-8 !rounded-md !bg-secondary !px-3 !text-xs !text-secondary-foreground",
          closeButton:
            "!left-auto !right-2 !top-2 !size-5 !translate-x-0 !translate-y-0 !border-border !bg-secondary !text-muted-foreground hover:!bg-border",
          success: "before:!bg-success",
          error: "before:!bg-destructive",
          warning: "before:!bg-warning",
          info: "before:!bg-foreground",
          loading: "before:!bg-muted-foreground",
        },
      }}
    />
  );
}

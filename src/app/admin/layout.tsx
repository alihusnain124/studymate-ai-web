"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BrandedLoader } from "@/components/branded-loader";
import { useAppSelector } from "@/store/hooks";
import { UserRole } from "@/types";

/**
 * Role gate only — the chrome comes from AppShell inside each admin page, so
 * every signed-in surface shares one layout.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, initialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized) return;
    if (!user) {
      router.replace("/login");
    } else if (user.role !== UserRole.ADMIN) {
      router.replace("/dashboard");
    }
  }, [initialized, user, router]);

  if (!initialized || !user || user.role !== UserRole.ADMIN) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <BrandedLoader />
      </div>
    );
  }

  return <>{children}</>;
}

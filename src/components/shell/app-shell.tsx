"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  FileStack,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  Menu,
  Sparkles,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { BrandedLoader } from "@/components/branded-loader";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/user-avatar";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logoutUser } from "@/features/auth/thunk";
import { fetchApplications } from "@/features/applications/thunk";
import { fetchUnreadCounts } from "@/features/messages/thunk";
import { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  badge?: number;
  disabled?: boolean;
}

interface AppShellProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** Chat-style pages that own their scrolling and need no page padding. */
  flush?: boolean;
}

/**
 * The signed-in chrome: fixed sidebar, sticky topbar, full-bleed content.
 * Also handles the auth redirect, so pages only render their own content.
 */
export function AppShell({ title, description, actions, children, flush }: AppShellProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const { user, initialized } = useAppSelector((state) => state.auth);
  const { items: applications } = useAppSelector((state) => state.applications);
  const { unread } = useAppSelector((state) => state.messages);

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialized && !user) {
      router.replace("/login");
    }
  }, [initialized, user, router]);

  // Personal details are collected in onboarding now, not at sign-up — nobody
  // gets the signed-in chrome until they've been through it.
  const needsOnboarding = !!user && !user.isOnboarded && user.role !== UserRole.ADMIN;

  useEffect(() => {
    if (needsOnboarding) {
      router.replace("/onboarding");
    }
  }, [needsOnboarding, router]);

  useEffect(() => {
    if (!user) return;
    dispatch(fetchApplications());
    dispatch(fetchUnreadCounts());
  }, [user, dispatch]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  // Route changes close the mobile drawer.
  useEffect(() => setMobileNavOpen(false), [pathname]);

  if (!initialized || !user || needsOnboarding) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <BrandedLoader />
      </div>
    );
  }

  const primaryApplication = applications[0];
  const totalUnread = unread.reduce((sum, item) => sum + item.unread, 0);
  const navItems = buildNavItems(user.role, primaryApplication?.id, totalUnread);

  async function handleLogout() {
    await dispatch(logoutUser());
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ---- Sidebar ---- */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-border bg-card transition-transform duration-300 lg:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link href="/dashboard" className="flex items-baseline gap-2">
            <span className="font-display text-xl leading-none tracking-tight">StudyMate</span>
            <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="text-muted-foreground lg:hidden"
            aria-label="Close navigation"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          <p className="eyebrow px-3 pt-2 pb-3">Workspace</p>
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => {
              const active =
                pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <li key={item.label}>
                  <Link
                    href={item.disabled ? "#" : item.href}
                    aria-disabled={item.disabled}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-md px-3 py-2 text-[13.5px] transition-colors",
                      active
                        ? "bg-secondary font-medium text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                      item.disabled && "pointer-events-none opacity-40",
                    )}
                  >
                    {active && (
                      <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-accent" />
                    )}
                    <item.icon className="size-4" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge ? (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-semibold text-destructive-foreground">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border p-4">
          <p className="eyebrow">Assistant</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Ask about documents, visas and deadlines — it reads your application.
          </p>
          <Link
            href="/chat"
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            Open assistant
            <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </aside>

      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* ---- Main column ---- */}
      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/90 px-5 backdrop-blur-md lg:px-8">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="text-muted-foreground lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-[22px] leading-tight">{title}</h1>
            {description && (
              <p className="truncate text-xs text-muted-foreground">{description}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {actions}
            <ThemeToggle />
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                title={user.fullName}
                className="flex items-center gap-2 rounded-lg border border-border bg-card p-1 pr-2.5 transition-colors hover:border-border-strong"
              >
                <UserAvatar avatarUrl={user.avatarUrl} fullName={user.fullName} className="size-7" />
                <span className="hidden max-w-28 truncate text-sm md:block">
                  {user.fullName.split(" ")[0]}
                </span>
              </button>

              {menuOpen && (
                <div className="animate-pop absolute right-0 z-40 mt-2 w-60 overflow-hidden rounded-lg border border-border bg-popover">
                  <div className="px-4 py-3">
                    <p className="truncate text-sm font-semibold">{user.fullName}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{user.email}</p>
                    <Badge variant="secondary" className="mt-2 capitalize">
                      {user.role}
                    </Badge>
                  </div>
                  <div className="h-px bg-border" />
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-secondary"
                  >
                    <UserRound className="size-4 text-muted-foreground" />
                    Profile settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="size-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className={cn(flush ? "" : "px-5 py-8 lg:px-8 lg:py-10")}>{children}</main>
      </div>
    </div>
  );
}

function buildNavItems(role: UserRole, applicationId: string | undefined, unread: number): NavItem[] {
  if (role === UserRole.ADMIN) {
    return [
      { label: "Overview", href: "/admin", icon: LayoutDashboard },
      { label: "Applications", href: "/admin/applications", icon: FileStack },
      { label: "Consultants", href: "/admin/consultants", icon: Building2 },
      { label: "Students", href: "/admin/students", icon: Users },
      { label: "AI assistant", href: "/chat", icon: Sparkles },
      { label: "Profile", href: "/profile", icon: UserRound },
    ];
  }

  if (role === UserRole.CONSULTANT) {
    return [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "AI assistant", href: "/chat", icon: Sparkles },
      { label: "Profile", href: "/profile", icon: UserRound },
    ];
  }

  return [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    {
      label: "Documents",
      href: applicationId ? `/applications/${applicationId}/documents` : "/onboarding",
      icon: FileStack,
      disabled: !applicationId,
    },
    { label: "AI assistant", href: "/chat", icon: Sparkles },
    {
      label: "Messages",
      href: applicationId ? `/applications/${applicationId}/messages` : "/onboarding",
      icon: MessagesSquare,
      badge: unread || undefined,
      disabled: !applicationId,
    },
    { label: "Profile", href: "/profile", icon: UserRound },
  ];
}

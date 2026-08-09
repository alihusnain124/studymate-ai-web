import Link from "next/link";
import { Check, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_BULLETS = [
  "AI-grounded document checklists",
  "Real-time application readiness",
  "Built for students & consultants",
];

export function AuthShell({
  heroTitle,
  heroSubtitle,
  heroBullets = DEFAULT_BULLETS,
  tab,
  title,
  subtitle,
  children,
  footer,
}: {
  heroTitle: string;
  heroSubtitle: string;
  heroBullets?: string[];
  /** Shows the Log In / Sign Up pill switcher, highlighting the active one. */
  tab?: "login" | "register";
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Hero panel — fixed navy brand surface, not theme-adaptive */}
      <div className="relative hidden overflow-hidden bg-brand text-brand-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Link href="/" className="relative flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand-accent text-brand-accent-foreground">
            <GraduationCap className="size-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            StudyMate AI
          </span>
        </Link>

        <div className="relative max-w-md">
          <h2 className="text-balance font-display text-4xl font-bold tracking-tight">
            {heroTitle}
          </h2>
          <p className="mt-4 text-base text-brand-foreground/70">
            {heroSubtitle}
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {heroBullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3 text-sm">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/20 text-brand-accent">
                  <Check className="size-3" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-brand-foreground/40">
          AI assistance for preparation — not official immigration advice.
        </p>
      </div>

      {/* Form panel — forced light regardless of the app's dark-first theme */}
      <div className="force-light flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-[400px]">
          <Link
            href="/"
            className="mb-8 flex items-center justify-center gap-2 lg:hidden"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              StudyMate AI
            </span>
          </Link>

          {tab && (
            <div className="mb-6 flex rounded-full border border-border bg-secondary p-1">
              <Link
                href="/login"
                className={cn(
                  "flex-1 rounded-full py-2 text-center text-sm font-medium transition-colors",
                  tab === "login"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Log In
              </Link>
              <Link
                href="/register"
                className={cn(
                  "flex-1 rounded-full py-2 text-center text-sm font-medium transition-colors",
                  tab === "register"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Sign Up
              </Link>
            </div>
          )}

          <div className="mb-6 text-center">
            <h1 className="font-display text-xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-6 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

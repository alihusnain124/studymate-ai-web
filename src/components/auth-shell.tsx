import Link from "next/link";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { cn } from "@/lib/utils";

const DEFAULT_NOTES = [
  ["01", "Pick your destination", "Country, university and program in under a minute."],
  ["02", "Upload what's needed", "A checklist built for your degree level, reviewed by AI."],
  ["03", "Stay in sync", "Your consultant sees the same file you do."],
];

/**
 * Split auth layout: an editorial left column that carries the brand, a plain
 * right column that carries the form. Both follow the active theme.
 */
export function AuthShell({
  eyebrow,
  heroTitle,
  heroSubtitle,
  tab,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow?: string;
  heroTitle: string;
  heroSubtitle: string;
  /** Shows the Log in / Create account switcher. */
  tab?: "login" | "register";
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="relative grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Signed-out visitors get the same light/dark control as the app. */}
      <ThemeToggle className="absolute top-5 right-5 z-10 size-8 bg-background/80 backdrop-blur-sm" />

      {/* ---- Editorial column ---- */}
      <div className="relative hidden flex-col justify-between border-r border-border bg-card p-12 lg:flex">
        <div className="dotted pointer-events-none absolute inset-0 opacity-40" />

        <Link href="/" className="relative flex items-baseline gap-2">
          <span className="font-display text-2xl leading-none tracking-tight">StudyMate</span>
          <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
        </Link>

        <div className="relative max-w-lg">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="mt-4 font-display text-[2.75rem] leading-[1.08] text-balance">
            {heroTitle}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            {heroSubtitle}
          </p>

          <dl className="mt-12 flex flex-col">
            {DEFAULT_NOTES.map(([step, term, description]) => (
              <div key={step} className="flex gap-5 border-t border-border py-4">
                <dt className="w-6 shrink-0 pt-0.5 font-mono text-[11px] text-muted-foreground">
                  {step}
                </dt>
                <dd>
                  <p className="text-sm font-medium">{term}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="relative text-xs text-muted-foreground">
          Preparation support — not official immigration advice.
        </p>
      </div>

      {/* ---- Form column ---- */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px]">
          <Link href="/" className="mb-10 flex items-baseline justify-center gap-2 lg:hidden">
            <span className="font-display text-2xl leading-none tracking-tight">StudyMate</span>
            <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
          </Link>

          {tab && (
            <div className="mb-8 flex border-b border-border">
              <Link
                href="/login"
                className={cn(
                  "-mb-px border-b-2 px-4 pb-3 text-sm transition-colors",
                  tab === "login"
                    ? "border-foreground font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                Log in
              </Link>
              <Link
                href="/register"
                className={cn(
                  "-mb-px border-b-2 px-4 pb-3 text-sm transition-colors",
                  tab === "register"
                    ? "border-foreground font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                Create account
              </Link>
            </div>
          )}

          <div className="mb-7">
            <h1 className="font-display text-[28px] leading-tight">{title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}

          {footer && <div className="mt-7 text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </main>
  );
}

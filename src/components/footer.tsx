import Link from "next/link";
import { GraduationCap, Mail, MapPin } from "lucide-react";

const PRODUCT_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Destinations", href: "/#destinations" },
  { label: "FAQ", href: "/#faq" },
];

const COMPANY_LINKS = [
  { label: "Log in", href: "/login" },
  { label: "Get started", href: "/register" },
];

const LEGAL_LINKS = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
];

export function Footer() {
  return (
    <footer className="w-full bg-brand text-brand-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="size-6 text-brand-foreground" />
            <span className="font-display text-base font-bold tracking-tight">StudyMate AI</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-brand-foreground/70">
            Your AI-powered guide to studying abroad — application checklists, document review,
            and consultant support in one workspace.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-brand-foreground/70">
            <a href="mailto:hello@studymate.ai" className="flex items-center gap-2 hover:text-brand-foreground">
              <Mail className="size-4" />
              hello@studymate.ai
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="size-4" />
              Remote-first, worldwide
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-foreground/50">
            Product
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {PRODUCT_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="inline-block text-brand-foreground/70 transition-all duration-200 hover:translate-x-1 hover:text-brand-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-foreground/50">
            Account
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {COMPANY_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="inline-block text-brand-foreground/70 transition-all duration-200 hover:translate-x-1 hover:text-brand-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-foreground/50">
            Legal
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="inline-block text-brand-foreground/70 transition-all duration-200 hover:translate-x-1 hover:text-brand-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-foreground/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-between gap-3 px-6 py-6 text-xs text-brand-foreground/50 sm:flex-row">
          <span>© {new Date().getFullYear()} StudyMate AI. All rights reserved.</span>
          <span>Not a substitute for official immigration advice.</span>
        </div>
      </div>
    </footer>
  );
}

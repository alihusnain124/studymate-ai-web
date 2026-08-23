import Link from "next/link";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Features", href: "/#features" },
      { label: "For consultants", href: "/#consultants" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "Reset password", href: "/forgot-password" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))] lg:px-10">
        <div>
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl leading-none tracking-tight">StudyMate</span>
            <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Application checklists, document review and consultant collaboration for students
            heading abroad.
          </p>
          <a
            href="mailto:hello@studymate.ai"
            className="mt-5 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            hello@studymate.ai
          </a>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.heading}>
            <h3 className="eyebrow">{column.heading}</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} StudyMate AI</p>
          <p>Preparation support — not official immigration advice.</p>
        </div>
      </div>
    </footer>
  );
}

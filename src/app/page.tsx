import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  FileCheck2,
  MessagesSquare,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "For consultants", href: "#consultants" },
  { label: "FAQ", href: "#faq" },
];

const STEPS = [
  {
    number: "01",
    title: "Tell us where you're headed",
    body: "Country, university, program, degree level, intake. Ninety seconds, no account required to look around.",
  },
  {
    number: "02",
    title: "Get the checklist for your case",
    body: "Requirements differ by degree level and destination. A master's needs referees and a degree certificate; a bachelor's doesn't.",
  },
  {
    number: "03",
    title: "Upload and get read back",
    body: "Every file is checked the moment it lands: is it the right document, is it legible, is the test score still valid.",
  },
  {
    number: "04",
    title: "Hand it to your consultant",
    body: "They see the same file you do, approve or send back with a note, and answer in the same thread.",
  },
];

const FEATURES = [
  {
    icon: FileCheck2,
    title: "A checklist that knows your program",
    body: "Ten document slots, each marked required or optional based on your degree level and destination — not a generic list.",
  },
  {
    icon: ScanLine,
    title: "Document review on upload",
    body: "Blank score sections, expired test dates, a bank statement uploaded as a passport — caught before your consultant ever opens it.",
  },
  {
    icon: Sparkles,
    title: "An assistant that read your file",
    body: "Ask what's missing and it answers from your actual application: your country, your program, your outstanding documents.",
  },
  {
    icon: MessagesSquare,
    title: "One thread with your consultant",
    body: "Messages live on the application, not in a mailbox. Rejections come with a reason attached to the document.",
  },
  {
    icon: ShieldCheck,
    title: "Readiness you can trust",
    body: "An upload counts half; approval counts it in full. The percentage moves only when something real changed.",
  },
  {
    icon: Users,
    title: "Built for both sides",
    body: "Students see one clear next step. Consultants see every student, every application, and what's waiting on them.",
  },
];

const CHECKLIST_PREVIEW = [
  { label: "Passport", state: "Approved" },
  { label: "Academic transcript", state: "In review" },
  { label: "English test score", state: "2 issues" },
  { label: "Statement of purpose", state: "Missing" },
  { label: "Proof of funds", state: "Missing" },
];

const CONSULTANT_POINTS = [
  "Every assigned application in one list, sorted by what needs you",
  "Approve or reject a document with a note the student actually sees",
  "Invite students by email — they land in your workspace already linked",
  "Unread counts per thread, so nothing sits for three days",
];

const FAQS = [
  {
    question: "Is this immigration advice?",
    answer:
      "No. It's preparation support — checklists, document checks and drafting help. Visa rules change and depend on your nationality, so anything binding should be confirmed with the embassy or the university's admissions office.",
  },
  {
    question: "What happens to my passport and bank statements?",
    answer:
      "They're stored against your application and visible to you, the consultant assigned to that application, and platform admins. Nobody else on the platform can open another student's file.",
  },
  {
    question: "Can I use it without a consultant?",
    answer:
      "Yes. Self-managed applications get the same checklist, the same document review and the same assistant. You can attach a consultant later without redoing anything.",
  },
  {
    question: "How accurate is the document review?",
    answer:
      "It's a first pass, and it says so. It reads what's visible in the file and flags mismatches, expiry dates and missing sections. A human consultant still makes the call on every document.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* ---- Nav ---- */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl leading-none tracking-tight">StudyMate</span>
            <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="size-8" />
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}
            >
              Log in
            </Link>
            <Link href="/register" className={cn(buttonVariants({ size: "sm" }))}>
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ---- Hero ---- */}
        <section className="border-b border-border">
          <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-10 lg:py-28">
            <div>
              <p className="eyebrow animate-fade-up">Study abroad, without the guesswork</p>
              <h1 className="animate-fade-up mt-5 max-w-2xl font-display text-[2.75rem] leading-[1.05] tracking-tight text-balance [animation-delay:60ms] sm:text-6xl">
                Know exactly what your application still needs.
              </h1>
              <p className="animate-fade-up mt-6 max-w-lg text-[15px] leading-relaxed text-muted-foreground [animation-delay:120ms]">
                A checklist built for your program, documents read the moment you upload them, and
                one thread with the consultant handling your case. From first choice to submitted.
              </p>

              <div className="animate-fade-up mt-9 flex flex-wrap gap-3 [animation-delay:180ms]">
                <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
                  Start your application
                </Link>
                <a
                  href="#how-it-works"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  See how it works
                </a>
              </div>

              <dl className="animate-fade-up mt-14 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border [animation-delay:240ms]">
                {[
                  ["10", "document slots tracked"],
                  ["4", "roles in one workspace"],
                  ["1", "thread per application"],
                ].map(([value, label]) => (
                  <div key={label} className="bg-background px-4 py-4">
                    <dt className="font-display text-2xl tabular-nums">{value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-muted-foreground">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Product preview, built from the real primitives */}
            <div className="animate-fade-up relative [animation-delay:300ms]">
              <div className="dotted pointer-events-none absolute -inset-6 -z-10 opacity-50" />
              <div className="rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div>
                    <p className="eyebrow">Readiness</p>
                    <p className="mt-1.5 font-display text-3xl tabular-nums">44%</p>
                  </div>
                  <Badge variant="outline">Document review</Badge>
                </div>

                <div className="px-5 py-4">
                  <Progress value={44} />
                  <ul className="mt-5 divide-y divide-border">
                    {CHECKLIST_PREVIEW.map((item) => (
                      <li key={item.label} className="flex items-center justify-between py-3">
                        <span className="flex items-center gap-2.5 text-sm">
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              item.state === "Approved"
                                ? "bg-success"
                                : item.state === "In review"
                                  ? "bg-warning"
                                  : item.state === "2 issues"
                                    ? "bg-destructive"
                                    : "bg-border-strong",
                            )}
                          />
                          {item.label}
                        </span>
                        <span className="text-xs text-muted-foreground">{item.state}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-3 border-t border-border px-5 py-4">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">AI review:</span> the English test
                    report is missing its Writing score and the test date is more than two years
                    old.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- How it works ---- */}
        <section id="how-it-works" className="border-b border-border">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-20 lg:px-10 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[380px_minmax(0,1fr)]">
              <div>
                <p className="eyebrow">How it works</p>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
                  Four steps, and none of them is &ldquo;search a forum&rdquo;.
                </h2>
              </div>

              <div>
                {STEPS.map((step, index) => (
                  <Reveal key={step.number} delay={index * 70}>
                    <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-border py-7 last:border-b">
                      <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                      <div>
                        <h3 className="text-[15px] font-medium">{step.title}</h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---- Features ---- */}
        <section id="features" className="border-b border-border">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-20 lg:px-10 lg:py-24">
            <p className="eyebrow">What you get</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
              Everything the process actually requires, in one workspace.
            </h2>

            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 50} className="bg-background">
                  <div className="h-full p-7">
                    <feature.icon className="size-4.5 text-muted-foreground" />
                    <h3 className="mt-5 text-[15px] font-medium">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Consultants ---- */}
        <section id="consultants" className="border-b border-border">
          <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-24">
            <div>
              <p className="eyebrow">For consultants and agencies</p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
                Stop chasing documents over WhatsApp.
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Every student you invite arrives with their file already structured. You review what
                they upload, not what they remembered to send.
              </p>

              <ul className="mt-9 flex flex-col gap-3">
                {CONSULTANT_POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-9")}
              >
                Create a consultant account
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-card">
              <div className="border-b border-border px-5 py-4">
                <p className="eyebrow">My students</p>
              </div>
              <ul className="divide-y divide-border">
                {[
                  ["Ahmed Khan", "Germany · Master's", 44, "2 unread"],
                  ["Layla Haq", "Canada · Bachelor's", 88, null],
                  ["Marco Silva", "Australia · PhD", 12, "1 unread"],
                ].map(([name, meta, readiness, unread]) => (
                  <li key={name as string} className="flex items-center gap-4 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>
                    </div>
                    <div className="hidden w-28 items-center gap-2 sm:flex">
                      <Progress value={readiness as number} />
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {readiness as number}%
                      </span>
                    </div>
                    {unread ? (
                      <Badge variant="destructive">{unread as string}</Badge>
                    ) : (
                      <Badge variant="success">Clear</Badge>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---- FAQ ---- */}
        <section id="faq" className="border-b border-border">
          <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-[380px_minmax(0,1fr)] lg:px-10 lg:py-24">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Straight answers.
              </h2>
            </div>

            <div>
              {FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-t border-border py-6 last:border-b"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-6 text-[15px] font-medium list-none">
                    {faq.question}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---- CTA ---- */}
        <section className="bg-foreground text-background">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-8 px-6 py-20 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div>
              <h2 className="max-w-xl font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
                Find out what your application is missing.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-70">
                Free to start. No consultant required — attach one whenever you want.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex h-11 items-center rounded-lg bg-background px-6 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
            >
              Start your application
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

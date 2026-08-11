import Link from "next/link";
import {
  ArrowRight,
  FileCheck2,
  GraduationCap,
  ListChecks,
  MessageCircleMore,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Destinations", href: "#destinations" },
  { label: "FAQ", href: "#faq" },
];

const STATS = [
  { value: "5", label: "Destination countries" },
  { value: "12k+", label: "Documents reviewed" },
  { value: "98%", label: "Checklist accuracy" },
  { value: "24/7", label: "AI assistant uptime" },
];

const DESTINATIONS = [
  { flag: "🇬🇧", name: "United Kingdom" },
  { flag: "🇨🇦", name: "Canada" },
  { flag: "🇦🇺", name: "Australia" },
  { flag: "🇺🇸", name: "United States" },
  { flag: "🇩🇪", name: "Germany" },
];

const HOW_IT_WORKS = [
  {
    title: "Tell us your plan",
    description: "Pick your country, university, program, and intake — takes under two minutes.",
  },
  {
    title: "Get your checklist",
    description:
      "A personalized document checklist for your exact application, grounded in official sources.",
  },
  {
    title: "Upload & review",
    description: "Upload your documents and get AI-assisted review before anything is missing.",
  },
  {
    title: "Stay application-ready",
    description: "Track your readiness in one place, with your consultant if you have one.",
  },
];

const FEATURES = [
  {
    icon: MessageCircleMore,
    title: "AI study-abroad assistant",
    description:
      "Ask about proof of funds, IELTS requirements, or what's still missing — answered for your specific application, not generic advice.",
  },
  {
    icon: ListChecks,
    title: "Smart document checklist",
    description:
      "Application and visa documents laid out clearly, with status for each: complete, missing, or needs review.",
  },
  {
    icon: FileCheck2,
    title: "AI document review",
    description:
      "Upload a document and get a pass/warning/fail read before you submit — assistance, not official immigration advice.",
  },
  {
    icon: Users,
    title: "Consultant dashboard",
    description:
      "Consultants track every student's progress, missing documents, and AI conversations from one view.",
  },
];

const FAQS = [
  {
    q: "Is this official immigration advice?",
    a: "No. StudyMate AI assists with preparation and organization. Requirements are grounded in official sources with a last-verified date, but you should always confirm with the relevant visa authority or your university.",
  },
  {
    q: "Which countries are supported?",
    a: "UK, Canada, Australia, the United States, and Germany today, with more destinations being added.",
  },
  {
    q: "Can my consultant see my application?",
    a: "Only if you're working with one on the platform — consultant access is scoped to the students assigned to them.",
  },
];

export default function LandingPage() {
  return (
    <>
      <main className="flex-1 bg-background">
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-6 text-foreground" />
              <span className="font-display text-base font-bold tracking-tight">
                StudyMate AI
              </span>
            </div>

            <div className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
                Log in
              </Link>
              <Link href="/register" className={cn(buttonVariants({ size: "sm" }))}>
                Get started
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative w-full overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_60%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]"
          />
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
            <Badge
              variant="outline"
              className="animate-fade-up gap-2 px-3 py-1 [animation-delay:0ms]"
            >
              <span className="size-1.5 animate-float rounded-full bg-success" />
              Now supporting 5 destinations
            </Badge>

            <h1 className="max-w-3xl animate-fade-up text-balance font-display text-4xl font-bold tracking-tight [animation-delay:80ms] sm:text-6xl">
              Your AI-powered guide to studying abroad.
            </h1>

            <p className="max-w-xl animate-fade-up text-balance text-muted-foreground [animation-delay:160ms] sm:text-lg">
              Know exactly what you need, prepare your documents, and stay application-ready — for
              the specific university and visa you&apos;re applying for.
            </p>

            <div className="mt-2 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:240ms]">
              <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
                Start Your Application
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#how-it-works"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
              >
                Explore How It Works
              </a>
            </div>
          </div>
        </section>

        {/* Stats band — full-width black/white contrast */}
        <section className="w-full bg-brand text-brand-foreground">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-brand-foreground/60 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="w-full px-6 py-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                How it works
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                From destination to document-ready
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={step.title} className="relative">
                  <div className="mb-3 font-display text-2xl font-bold text-accent/40">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* Features */}
        <section id="features" className="w-full bg-card px-6 py-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                The workspace
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Application, checklist, documents, and AI — in one place
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <Card key={title} className="group flex min-h-70 flex-col">
                  <CardHeader className="p-8 pb-3">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle className="text-xl">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* Destinations */}
        <section id="destinations" className="w-full px-6 py-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Supported destinations
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Wherever you&apos;re applying
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {DESTINATIONS.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
                >
                  <span className="text-lg">{d.flag}</span>
                  <span className="text-sm font-medium">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust — full-width white contrast band */}
        <section className="force-light w-full border-y border-border">
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-20 text-center">
            <ShieldCheck className="mx-auto size-8 text-accent" />
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
              Grounded in verified sources
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every requirement StudyMate AI shows you is tied to an official source and a
              last-verified date — never invented, always checkable. AI assistance, not a
              substitute for official immigration advice.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="w-full px-6 py-20">
          <div className="mx-auto w-full max-w-2xl">
            <h2 className="text-center font-display text-2xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
            <div className="mt-8 flex flex-col gap-6">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold">{faq.q}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative w-full overflow-hidden border-t border-border bg-brand text-brand-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,color-mix(in_oklab,var(--brand-accent)_18%,transparent),transparent_60%)]"
          />
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-6 py-20 text-center">
            <span className="flex size-11 animate-float items-center justify-center rounded-full bg-brand-accent text-brand-accent-foreground">
              <Sparkles className="size-5" />
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to get application-ready?
            </h2>
            <p className="max-w-md text-balance text-brand-foreground/70">
              Join students preparing for the UK, Canada, Australia, the US, and Germany with a
              clear, checked, AI-guided checklist.
            </p>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-brand-accent text-brand-accent-foreground hover:opacity-90",
              )}
            >
              Start Your Application
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

import Link from "next/link";
import { Footer } from "@/components/footer";
import { ThemeToggle } from "@/components/shell/theme-toggle";

export interface LegalSection {
  heading: string;
  /** Paragraphs and bullet lists, rendered in order. */
  blocks: (string | { list: string[] })[];
}

/**
 * Shared chrome for the policy pages: a sticky in-page contents rail on wide
 * screens, numbered sections, and hairline rules — same language as the rest
 * of the product.
 */
export function LegalPage({
  title,
  summary,
  lastUpdated,
  sections,
}: {
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl leading-none tracking-tight">StudyMate</span>
            <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to site
            </Link>
            <ThemeToggle className="size-8" />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
            <p className="eyebrow">Legal</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              {summary}
            </p>
            <p className="mt-8 font-mono text-xs text-muted-foreground">
              Last updated {lastUpdated}
            </p>
          </div>
        </section>

        <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-10 lg:py-20">
          <nav className="h-fit lg:sticky lg:top-24">
            <p className="eyebrow">Contents</p>
            <ol className="mt-4 flex flex-col gap-2.5">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${index + 1}`}
                    className="flex gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index + 1}`}
                className="scroll-mt-24 border-t border-border py-9 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex gap-4">
                  <span className="mt-1 font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 max-w-2xl">
                    <h2 className="font-display text-xl tracking-tight">{section.heading}</h2>
                    <div className="mt-4 flex flex-col gap-4">
                      {section.blocks.map((block, blockIndex) =>
                        typeof block === "string" ? (
                          <p
                            key={blockIndex}
                            className="text-sm leading-relaxed text-muted-foreground"
                          >
                            {block}
                          </p>
                        ) : (
                          <ul key={blockIndex} className="flex flex-col gap-2.5">
                            {block.list.map((item) => (
                              <li
                                key={item}
                                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span className="mt-2 size-1 shrink-0 rounded-full bg-border-strong" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

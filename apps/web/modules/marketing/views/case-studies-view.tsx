import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent } from "@coss/ui/components/card";
import { ArrowUpRight, Quote } from "lucide-react";
import Link from "next/link";
import MarketingPageWrapper from "~/marketing/components/wrapper/page-wrapper";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface CaseStudyStat {
  label: string;
  value: string;
}

interface CaseStudyEntry {
  title: string;
  summary: string;
  tags: string[];
}

interface CaseStudyTestimonial {
  quote: string;
  name: string;
  role: string;
}

const stats: CaseStudyStat[] = [
  { label: "Avg. sessions in first 90 days", value: "6+" },
  { label: "Teams with structured programs", value: "120+" },
  { label: "Coach specialties represented", value: "35+" },
];

const cases: CaseStudyEntry[] = [
  {
    title: "Metro team lifts conversion in 12 weeks",
    summary:
      "A 40-agent residential team paired new licensees with negotiation-focused coaches. Managers saw faster first-deal cycles and fewer stalled pipelines.",
    tags: ["Onboarding", "Residential", "Team program"],
  },
  {
    title: "Luxury specialist doubles referral flow",
    summary:
      "An individual producer used monthly strategy sessions to tighten listing presentation and sphere nurture—without adding more hours to the week.",
    tags: ["Luxury", "Solo agent", "GCI growth"],
  },
  {
    title: "Brokerage standardizes coaching across 6 offices",
    summary:
      "Leadership rolled out a shared playbook and coach bench. Reporting gave visibility into participation and helped justify continued investment.",
    tags: ["Enterprise", "Multi-office", "Leadership"],
  },
];

const testimonials: CaseStudyTestimonial[] = [
  {
    quote: "We finally had one place to run coaching—not a patchwork of calendars and spreadsheets.",
    name: "Alex R.",
    role: "VP of Growth, regional brokerage",
  },
  {
    quote: "My coach pushed on the one habit that moved my pipeline—small tweaks, compounding results.",
    name: "Taylor K.",
    role: "Top producer, Sun Belt market",
  },
];

export default function CaseStudiesView(): JSX.Element {
  return (
    <MarketingPageWrapper>
      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-20 px-4 pb-24">
        <header className="text-center">
          <h1 className={classNames(TITLE_TAILWIND_CLASS, "font-semibold text-foreground tracking-tight")}>
            Success stories
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Illustrative outcomes from Dibs customers. Figures are directional examples for a prototype
            experience—not audited performance claims.
          </p>
        </header>

        <section>
          <div className="grid gap-6 sm:grid-cols-3">
            {stats.map((s) => (
              <Card key={s.label} className="border-border text-center">
                <CardContent className="p-8">
                  <p className="font-bold text-4xl text-blue-600 tracking-tight dark:text-blue-400">
                    {s.value}
                  </p>
                  <p className="mt-2 text-muted-foreground text-sm">{s.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2
            className={classNames(
              TITLE_TAILWIND_CLASS,
              "mb-8 text-center font-semibold text-foreground tracking-tight"
            )}>
            Case study snapshots
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {cases.map((c) => (
              <Card key={c.title} className="flex flex-col border-border">
                <CardContent className="flex flex-1 flex-col p-6">
                  <h3 className="font-semibold text-foreground text-lg">{c.title}</h3>
                  <p className="mt-3 flex-1 text-muted-foreground text-sm">{c.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700 text-xs dark:bg-blue-950/50 dark:text-blue-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
            Testimonials
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-border">
                <CardContent className="flex flex-col gap-4 p-6">
                  <Quote className="size-8 text-blue-500/80" />
                  <p className="text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-muted-foreground text-sm">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-muted/80 p-10 text-center">
          <h2 className="font-semibold text-2xl text-foreground sm:text-3xl">Explore coaches on Dibs</h2>
          <p className="max-w-xl text-muted-foreground">
            Ready to build your own story? Start with a coach who matches your market and goals.
          </p>
          <Link
            href="/coaches"
            className={classNames(
              buttonVariants({ size: "lg" }),
              "bg-blue-600 text-white hover:bg-blue-500"
            )}>
            Find a coach
            <ArrowUpRight className="ml-2 size-4" />
          </Link>
        </section>
      </div>
    </MarketingPageWrapper>
  );
}

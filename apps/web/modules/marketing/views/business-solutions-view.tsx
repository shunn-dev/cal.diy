import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent } from "@coss/ui/components/card";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Building2, Layers, ShieldCheck, Users, Video } from "lucide-react";
import Link from "next/link";
import MarketingPageWrapper from "~/marketing/components/wrapper/page-wrapper";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface SolutionProblem {
  title: string;
  body: string;
}

interface SolutionFeature {
  icon: LucideIcon;
  title: string;
  body: string;
}

const problems: SolutionProblem[] = [
  {
    title: "Inconsistent onboarding",
    body: "New agents ramp at different speeds—and managers do not have a repeatable coaching cadence.",
  },
  {
    title: "Hard-to-measure ROI",
    body: "Training happens, but leadership lacks clear signals on adoption, attendance, and outcomes.",
  },
  {
    title: "Tool sprawl",
    body: "Calendars, content, and reporting live in different places, so programs stall before they scale.",
  },
];

const features: SolutionFeature[] = [
  {
    icon: Users,
    title: "Programs that match your org chart",
    body: "Role-based paths for new agents, emerging leaders, and top producers—aligned to your playbook.",
  },
  {
    icon: Video,
    title: "Live coaching, centralized",
    body: "One place to schedule sessions, share resources, and keep momentum between meetings.",
  },
  {
    icon: BarChart3,
    title: "Visibility for leadership",
    body: "Engagement snapshots and progress markers that help you coach the coaches.",
  },
  {
    icon: Layers,
    title: "Flexible delivery",
    body: "Blend internal mentors with external specialists as your market and priorities shift.",
  },
  {
    icon: Building2,
    title: "Built for brokerages",
    body: "Team-wide access models, branded experiences, and workflows that respect how you operate.",
  },
  {
    icon: ShieldCheck,
    title: "Governance-friendly",
    body: "Clear expectations for data handling, access, and program quality across offices.",
  },
];

export default function BusinessSolutionsView(): JSX.Element {
  return (
    <MarketingPageWrapper>
      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-20 px-4 pb-24">
        <section className="text-center">
          <p className="font-semibold text-blue-600 text-sm uppercase tracking-wide dark:text-blue-400">
            Enterprise
          </p>
          <h1
            className={classNames(TITLE_TAILWIND_CLASS, "mt-3 font-semibold text-foreground tracking-tight")}>
            Coaching infrastructure for modern brokerages
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Dibs helps you deploy structured coaching at scale—without losing the human touch that actually
            changes behavior.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact-us"
              className={classNames(
                buttonVariants({ size: "lg" }),
                "bg-blue-600 text-white hover:bg-blue-500"
              )}>
              Contact sales
            </Link>
            <Link href="/how-it-works" className={buttonVariants({ variant: "outline", size: "lg" })}>
              See how coaching works
            </Link>
          </div>
        </section>

        <section>
          <h2
            className={classNames(
              TITLE_TAILWIND_CLASS,
              "mb-8 text-center font-semibold text-foreground tracking-tight"
            )}>
            Problems we hear from leadership
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {problems.map((p) => (
              <Card key={p.title} className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground text-lg">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm">{p.body}</p>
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
            What you get with Dibs
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.title} className="border-border">
                  <CardContent className="flex gap-4 p-6">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
                      <Icon className="size-5 text-blue-600 dark:text-blue-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{f.title}</h3>
                      <p className="mt-1 text-muted-foreground text-sm">{f.body}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-blue-200 bg-blue-50/80 p-10 text-center dark:border-blue-900 dark:bg-blue-950/30">
          <h2 className="font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
            Let&apos;s design a program for your offices
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Share your team size, markets, and goals. We will propose a rollout plan, coaching mix, and
            success metrics that fit your brokerage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact-us"
              className={classNames(
                buttonVariants({ size: "lg" }),
                "bg-blue-600 text-white hover:bg-blue-500"
              )}>
              Schedule a conversation
            </Link>
            <Link href="/case-studies" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Read success stories
            </Link>
          </div>
        </section>
      </div>
    </MarketingPageWrapper>
  );
}

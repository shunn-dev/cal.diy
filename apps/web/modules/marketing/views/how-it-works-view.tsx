"use client";

import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent } from "@coss/ui/components/card";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Building2, Compass, MessageCircle, Rocket, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import MarketingPageWrapper from "~/marketing/components/wrapper/page-wrapper";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface HowItWorksStep {
  step: string;
  title: string;
  body: string;
  icon: LucideIcon;
}

const steps: HowItWorksStep[] = [
  {
    step: "01",
    title: "Define your focus",
    body: "Clarify what you want to improve: listings, negotiations, team leadership, luxury, commercial, or something else. The clearer the goal, the better the match.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Find the right coach",
    body: "Browse coaches by specialty, market, and style. Review backgrounds and session formats so you know what to expect before you book.",
    icon: Search,
  },
  {
    step: "03",
    title: "Book and prepare",
    body: "Pick a time that fits your calendar. Come with a short agenda—wins, blockers, and one question you want answered—to make the session high leverage.",
    icon: MessageCircle,
  },
  {
    step: "04",
    title: "Execute and iterate",
    body: "Leave with concrete next steps. Re-book to build momentum, or switch coaches if your needs evolve. Coaching works best as a cadence, not a one-off.",
    icon: Rocket,
  },
];

export default function HowItWorksView(): JSX.Element {
  return (
    <MarketingPageWrapper>
      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-24 px-4 pb-24">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-4 pt-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-medium text-blue-700 text-sm dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
            <Sparkles className="size-4" />
            How it works
          </div>
          <h1 className={classNames(TITLE_TAILWIND_CLASS, "font-semibold text-foreground tracking-tight")}>
            Coaching that compounds
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A simple loop: match with expertise, show up prepared, apply what you learn, and repeat. No
            mystery process—just structured support from people who have done the work.
          </p>
        </motion.header>

        <ol className="relative flex flex-col gap-10">
          <div
            aria-hidden
            className="absolute top-6 bottom-6 left-[27px] hidden w-px bg-gradient-to-b from-blue-300/60 via-border to-transparent sm:block dark:from-blue-700/40"
          />
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="relative flex gap-4 sm:gap-8">
                <div className="flex shrink-0 flex-col items-center">
                  <div className="relative flex size-14 items-center justify-center rounded-full border border-blue-200 bg-background shadow-sm dark:border-blue-900">
                    <div className="absolute inset-1 rounded-full bg-blue-50 dark:bg-blue-950/40" />
                    <Icon className="relative size-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <span className="mt-2 font-mono font-semibold text-blue-600/80 text-xs tracking-wider dark:text-blue-400/80">
                    {s.step}
                  </span>
                </div>
                <Card className="flex-1 border-border transition-shadow hover:shadow-md">
                  <CardContent className="flex flex-col gap-2 p-6">
                    <h2 className="font-semibold text-foreground text-xl">{s.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                  </CardContent>
                </Card>
              </motion.li>
            );
          })}
        </ol>

        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 px-8 py-14 text-center text-white shadow-xl">
          <div
            aria-hidden
            className="-top-24 -right-24 absolute size-72 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden
            className="-bottom-24 -left-24 absolute size-72 rounded-full bg-blue-400/20 blur-3xl"
          />
          <h2 className="relative font-semibold text-2xl tracking-tight sm:text-3xl">
            Ready to start your loop?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-blue-100">
            Find a coach who fits your goals, or learn how to join the network as a coach yourself.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/coaches"
              className={classNames(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "shadow-lg shadow-blue-900/20"
              )}>
              Browse coaches
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link
              href="/become-coach"
              className={classNames(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white hover:bg-white/10"
              )}>
              Become a coach
            </Link>
          </div>
        </motion.section>

        <aside className="mx-auto w-full max-w-3xl">
          <div className="relative rounded-xl border-2 border-blue-200/70 border-dashed bg-blue-50/40 p-6 dark:border-blue-900/60 dark:bg-blue-950/20">
            <span className="-top-3 absolute left-6 inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-0.5 font-medium text-blue-600 text-xs uppercase tracking-wider dark:text-blue-400">
              <Building2 className="size-3.5" />
              Enterprise
            </span>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex-1">
                <h2 className="font-semibold text-foreground text-base">For teams and brokerages</h2>
                <p className="mt-1 text-muted-foreground text-sm">
                  Rolling out coaching across an office? We&apos;ll align programs, reporting, and coach mix
                  to your operating model.
                </p>
              </div>
              <Link
                href="/business-solutions"
                className={classNames(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0")}>
                Business solutions
                <ArrowRight className="ml-1.5 size-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </MarketingPageWrapper>
  );
}

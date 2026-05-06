"use client";

import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent } from "@coss/ui/components/card";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  DollarSign,
  Quote,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import MarketingPageWrapper from "~/marketing/components/wrapper/page-wrapper";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface BecomeCoachBenefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface BecomeCoachTestimonial {
  quote: string;
  name: string;
  role: string;
}

const benefits: BecomeCoachBenefit[] = [
  {
    icon: Users,
    title: "Qualified leads",
    description: "Connect with motivated agents and teams who are actively investing in their growth.",
  },
  {
    icon: Calendar,
    title: "Your schedule",
    description: "Set availability, session length, and boundaries so coaching fits the way you work.",
  },
  {
    icon: DollarSign,
    title: "Transparent earnings",
    description: "Clear payout expectations and tools to package your expertise without admin overhead.",
  },
  {
    icon: TrendingUp,
    title: "Grow your brand",
    description: "Showcase outcomes, specialties, and social proof on a marketplace built for coaching.",
  },
];

const requirements: string[] = [
  "Active real estate license (or equivalent brokerage leadership experience for team programs)",
  "Documented production, leadership, or training experience in your market",
  "Professional references and a short sample coaching outline",
  "Commitment to response times and a consistent client experience on Dibs",
];

const testimonials: BecomeCoachTestimonial[] = [
  {
    quote:
      "Dibs helped me turn weekend mentoring into a structured practice—with clients who actually show up prepared.",
    name: "Jordan M.",
    role: "Luxury residential coach",
  },
  {
    quote:
      "The marketplace positioning makes it easy to explain my niche. I spend less time selling and more time coaching.",
    name: "Priya S.",
    role: "Team development specialist",
  },
];

export default function BecomeCoachView(): JSX.Element {
  return (
    <MarketingPageWrapper>
      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-20 px-4 pb-24">
        <section className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex max-w-3xl flex-col items-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-medium text-blue-700 text-sm dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
              <Sparkles className="size-4" />
              Coaches wanted
            </div>
            <h1 className={classNames(TITLE_TAILWIND_CLASS, "font-semibold text-foreground tracking-tight")}>
              Join Our Elite Coaching Network
            </h1>
            <p className="text-lg text-muted-foreground">
              Partner with Dibs to deliver high-impact coaching for real estate professionals—without building
              your own booking stack from scratch.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <Link href="/coaches" className={buttonVariants({ size: "lg" })}>
                Apply to coach
              </Link>
              <Link href="/how-it-works" className={buttonVariants({ variant: "outline", size: "lg" })}>
                How it works
              </Link>
            </div>
          </motion.div>
        </section>

        <section>
          <h2
            className={classNames(
              TITLE_TAILWIND_CLASS,
              "mb-10 text-center font-semibold text-foreground tracking-tight"
            )}>
            Why coaches choose Dibs
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: index * 0.08, duration: 0.35 }}>
                  <Card className="h-full border-border">
                    <CardContent className="flex flex-col gap-3 p-6">
                      <div className="flex size-11 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
                        <Icon className="size-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <h3 className="font-semibold text-foreground text-lg">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-muted/80 p-8">
          <div className="mb-6 flex items-center gap-2">
            <BadgeCheck className="size-6 text-blue-600 dark:text-blue-400" />
            <h2 className="font-semibold text-2xl text-foreground tracking-tight sm:text-3xl">
              Requirements
            </h2>
          </div>
          <ul className="space-y-3">
            {requirements.map((line) => (
              <li key={line} className="flex gap-3 text-left text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-10 text-center font-semibold text-2xl text-foreground tracking-tight sm:text-3xl md:text-4xl">
            What coaches are saying
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <Card className="h-full border-border">
                  <CardContent className="flex h-full flex-col gap-4 p-6">
                    <Quote className="size-8 text-blue-500/80" />
                    <p className="flex-1 text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-muted-foreground text-sm">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 px-8 py-12 text-center text-white shadow-xl">
          <h2 className="font-semibold text-2xl tracking-tight sm:text-3xl">Ready to coach on Dibs?</h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-100">
            Tell us about your market focus and experience—we&apos;ll follow up with next steps to join the
            network.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/coaches" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              Start your application
            </Link>
            <Link
              href="/contact-us"
              className={classNames(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white hover:bg-white/10"
              )}>
              Talk to our team
            </Link>
          </div>
        </motion.section>
      </div>
    </MarketingPageWrapper>
  );
}

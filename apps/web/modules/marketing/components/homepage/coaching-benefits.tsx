"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Clock, Lightbulb, Presentation, Target, TrendingUp, Zap } from "lucide-react";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface CoachingBenefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

const benefits: CoachingBenefit[] = [
  {
    icon: TrendingUp,
    title: "Accelerated Growth",
    description:
      "Achieve in months what might otherwise take years through targeted guidance and accountability.",
  },
  {
    icon: Clock,
    title: "Time Optimization",
    description:
      "Focus on high-impact activities that drive results instead of wasting time on ineffective strategies.",
  },
  {
    icon: Lightbulb,
    title: "Strategic Insights",
    description: "Gain insider knowledge and proven techniques from professionals who've already succeeded.",
  },
  {
    icon: Target,
    title: "Goal Achievement",
    description:
      "Set clear, actionable goals with structured plans to reach them faster and more efficiently.",
  },
  {
    icon: Presentation,
    title: "Skill Development",
    description:
      "Enhance your negotiation, marketing, and client relationship skills through expert training.",
  },
  {
    icon: Zap,
    title: "Motivation & Accountability",
    description:
      "Stay motivated with regular check-ins and accountability from someone invested in your success.",
  },
];

export default function CoachingBenefits(): JSX.Element {
  return (
    <div className="w-full bg-gradient-to-b from-muted to-background py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className={`${TITLE_TAILWIND_CLASS} font-semibold text-foreground tracking-tight`}>
            Why Real Estate Coaching Works
          </h2>
          <p className="mx-auto mt-2 max-w-[700px] text-muted-foreground">
            Discover how personalized coaching can transform your real estate career
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: benefits.indexOf(benefit) * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                  <Icon className="size-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="mb-2 font-bold text-lg">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-2 font-medium text-foreground text-lg">
            &ldquo;The right coach doesn&apos;t just teach you what to do—they help you discover who you can
            become.&rdquo;
          </p>
          <p className="text-muted-foreground">— Top-performing agent with 5 years of coaching experience</p>
        </div>
      </div>
    </div>
  );
}

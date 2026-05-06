"use client";

import { buttonVariants } from "@coss/ui/components/button";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Briefcase, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface BusinessSolutionsFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: BusinessSolutionsFeature[] = [
  {
    icon: Users,
    title: "Team-Wide Coaching",
    description: "Structured coaching programs for your entire team, from new agents to top producers.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Track progress and ROI with detailed reporting on coaching effectiveness and agent growth.",
  },
  {
    icon: Briefcase,
    title: "Volume-Based Pricing",
    description: "Cost-effective solutions that scale with your team size and coaching needs.",
  },
];

export default function BusinessSolutions(): JSX.Element {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <div className="mb-4 inline-block rounded-lg bg-blue-100 px-3 py-1 text-blue-600 text-sm dark:bg-blue-900/30 dark:text-blue-400">
            For Brokerages &amp; Teams
          </div>
          <h2 className={`${TITLE_TAILWIND_CLASS} mb-4 font-semibold text-foreground tracking-tight`}>
            Elevate Your Entire Team with Structured Coaching
          </h2>
          <p className="mb-8 text-muted-foreground">
            Implement a comprehensive coaching program that drives consistent results across your entire
            organization. From new agents to seasoned professionals, give everyone the support they need to
            excel.
          </p>

          <div className="grid gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: features.indexOf(feature) * 0.1 }}
                  className="flex items-start">
                  <div className="mr-4 flex items-center justify-center rounded-full bg-blue-100 p-2 dark:bg-blue-900/30">
                    <Icon className="size-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/business-solutions" className={buttonVariants({ size: "lg" })}>
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent" />
          <Image
            src="/assets/coach-zoom-lrg-no_fill-crop-web.jpg"
            alt="Team coaching session on video call"
            width={1200}
            height={944}
            className="h-auto w-full rounded-xl shadow-lg"
          />
          <div className="absolute -top-4 -right-4 -z-20 size-72 rounded-full bg-blue-500/10 blur-3xl" />
        </div>
      </div>
    </div>
  );
}

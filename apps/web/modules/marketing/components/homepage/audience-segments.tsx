"use client";

import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Building, UserRound, Users } from "lucide-react";
import Link from "next/link";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface AudienceSegment {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  cta: string;
  link: string;
  features: string[];
}

const segments: AudienceSegment[] = [
  {
    id: 1,
    title: "For Real Estate Professionals",
    description:
      "Accelerate your career growth with personalized coaching from industry experts who understand your challenges.",
    icon: UserRound,
    cta: "Find Your Perfect Coach",
    link: "/coaches",
    features: [
      "One-on-one personalized coaching sessions",
      "Flexible scheduling to fit your busy calendar",
      "Specialized expertise in your target market",
      "Actionable strategies to increase listings and sales",
    ],
  },
  {
    id: 2,
    title: "For Coaches & Mentors",
    description:
      "Share your expertise, build your coaching business, and help shape the next generation of real estate professionals.",
    icon: Users,
    cta: "Learn More About Coaching",
    link: "/become-coach",
    features: [
      "Flexible scheduling on your terms",
      "Built-in payment processing and booking system",
      "Marketing tools to showcase your expertise",
      "Connect with motivated clients ready to learn",
    ],
  },
  {
    id: 3,
    title: "For Brokerages & Teams",
    description:
      "Implement structured coaching programs to elevate your entire team's performance and retention.",
    icon: Building,
    cta: "Business Solutions",
    link: "/business-solutions",
    features: [
      "Custom coaching programs for your entire team",
      "White-labeled platform and tools",
      "Performance analytics and reporting",
      "Volume-based pricing for cost efficiency",
    ],
  },
];

export default function AudienceSegments(): JSX.Element {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="mb-12 text-center">
        <h2 className={`${TITLE_TAILWIND_CLASS} font-semibold text-foreground tracking-tight`}>
          Real Estate Coaching Solutions for Everyone
        </h2>
        <p className="mx-auto mt-2 max-w-[700px] text-muted-foreground">
          Tailored coaching experiences designed for your specific needs and goals
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {segments.map((segment) => {
          const Icon = segment.icon;
          return (
            <motion.div
              key={segment.id}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-md">
              <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                <Icon className="size-6 text-blue-600 dark:text-blue-400" />
              </div>

              <h3 className="mb-3 font-bold text-xl">{segment.title}</h3>
              <p className="mb-4 text-muted-foreground">{segment.description}</p>

              <ul className="mb-6 flex-grow space-y-2">
                {segment.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg
                      className="mt-0.5 mr-2 size-5 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden>
                      <title>Included</title>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={segment.link} className={classNames(buttonVariants(), "mt-auto w-full")}>
                {segment.cta}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Building2, Calendar, Medal, Target, Users2, Video } from "lucide-react";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface MarketingCardItem {
  id: number;
  name: string;
  description: string;
  icon: LucideIcon;
}

const FeaturesData: MarketingCardItem[] = [
  {
    id: 1,
    name: "Expert Real Estate Coaches",
    description:
      "Connect with verified, experienced real estate professionals who have proven success in the industry.",
    icon: Medal,
  },
  {
    id: 2,
    name: "Flexible Scheduling",
    description: "Book coaching sessions that fit your schedule with our easy-to-use calendar integration.",
    icon: Calendar,
  },
  {
    id: 3,
    name: "Virtual Meetings",
    description: "Attend coaching sessions from anywhere through our integrated video conferencing platform.",
    icon: Video,
  },
  {
    id: 4,
    name: "Specialized Expertise",
    description: "Find coaches specializing in residential, commercial, luxury markets, and more.",
    icon: Building2,
  },
  {
    id: 5,
    name: "Goal-Oriented Training",
    description: "Get personalized guidance to achieve your specific real estate career objectives.",
    icon: Target,
  },
  {
    id: 6,
    name: "Community Support",
    description: "Join a network of like-minded professionals and learn from shared experiences.",
    icon: Users2,
  },
];

export default function MarketingCards(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center lg:w-[75%]">
      <div className="mb-[3rem] flex w-full flex-col text-center">
        <h2 className={`${TITLE_TAILWIND_CLASS} mt-2 font-semibold text-foreground tracking-tight`}>
          Why Choose Our Platform
        </h2>
        <p className="mx-auto mt-2 max-w-[500px] text-center text-muted-foreground">
          Everything you need to accelerate your real estate career with professional coaching
        </p>
      </div>
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FeaturesData.map((feature) => {
          const Icon = feature.icon;
          return (
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", bounce: 0.7 }}
              key={feature.id}
              className="mt-5 rounded-md border bg-card p-6 text-left transition-colors hover:border-blue-500">
              <div className="flex flex-col">
                <Icon className="mb-3 size-8 text-blue-500" />
                <div className="mb-2 font-medium text-lg">{feature.name}</div>
                <div className="max-w-[250px] font-normal text-muted-foreground text-sm">
                  {feature.description}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

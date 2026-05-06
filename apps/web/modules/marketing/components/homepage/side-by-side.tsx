import type { LucideIcon } from "lucide-react";
import { Award, ChartBar, Users2 } from "lucide-react";
import Image from "next/image";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

interface SideBySideFeature {
  name: string;
  description: string;
  icon: LucideIcon;
}

const features: SideBySideFeature[] = [
  {
    name: "Expert Guidance",
    description:
      "Learn from top-performing real estate professionals who have proven success in the industry.",
    icon: Award,
  },
  {
    name: "Measurable Results",
    description: "Track your progress with data-driven insights and achieve concrete improvements.",
    icon: ChartBar,
  },
  {
    name: "Supportive Community",
    description: "Join a network of ambitious real estate professionals.",
    icon: Users2,
  },
];

export default function SideBySide(): JSX.Element {
  return (
    <div className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-8">
            <div className="lg:max-w-lg">
              <p className={`${TITLE_TAILWIND_CLASS} font-semibold text-foreground tracking-tight`}>
                Transform Your Real Estate Career
              </p>
              <p className="mt-6 text-muted-foreground leading-8">
                Take your real estate business to new heights with personalized coaching from industry experts
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-muted-foreground leading-7 lg:max-w-none">
                {features.map((f) => (
                  <div key={f.name} className="relative pl-9">
                    <dt className="inline font-semibold text-foreground">
                      <f.icon className="absolute top-1 left-1 size-5 text-blue-500" />
                      {f.name}
                    </dt>{" "}
                    <dd className="inline text-muted-foreground">{f.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/assets/coach-laptop-call.png"
              alt="Coach on a video call with a client"
              width={600}
              height={400}
              className="h-[400px] w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

import classNames from "@calcom/ui/classNames";
import { buttonVariants } from "@coss/ui/components/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BorderBeam } from "~/marketing/components/magicui/border-beam";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

export default function HeroSection(): JSX.Element {
  return (
    <section
      className="mt-[3rem] flex flex-col items-center justify-center leading-6"
      aria-label="Real Estate Coaching Marketplace">
      <h1
        className={classNames(
          TITLE_TAILWIND_CLASS,
          "max-w-[1120px] scroll-m-20 text-center font-semibold text-foreground tracking-tight"
        )}>
        Elevate Your Real Estate Career with Expert Coaching
      </h1>
      <p className="mx-auto mt-2 max-w-[700px] text-center text-muted-foreground">
        Connect with top real estate coaches who can help you reach your full potential.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Link
          href="/coaches"
          className={classNames(buttonVariants({ size: "lg" }), "mt-5 animate-buttonheartbeat")}>
          Find Your Coach
        </Link>
        <Link
          href="/become-coach"
          className={classNames(buttonVariants({ variant: "outline" }), "mt-5 flex gap-1")}>
          Become a Coach <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="mx-auto mt-12 w-full max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-xl">
          <div className="absolute inset-0 z-10 bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent" />
          <Image
            src="/assets/mock-dashboard.png"
            alt="Cal.diy platform dashboard"
            width={1440}
            height={900}
            className="h-auto w-full rounded-xl shadow-2xl"
            priority
          />
          <BorderBeam size={250} duration={12} delay={9} />
        </div>
      </div>
    </section>
  );
}

"use client";

import { Skeleton } from "@coss/ui/components/skeleton";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Suspense } from "react";

const HeroSection: ComponentType = dynamic(() => import("~/marketing/components/homepage/hero-section"), {
  loading: (): JSX.Element => (
    <div className="mx-auto mt-[3rem] w-full max-w-6xl space-y-4 px-4">
      <Skeleton className="mx-auto h-12 w-full max-w-3xl" />
      <Skeleton className="mx-auto h-6 w-full max-w-xl" />
      <Skeleton className="mx-auto h-10 w-48" />
      <Skeleton className="mt-12 h-[400px] w-full rounded-xl" />
    </div>
  ),
});

const SideBySide: ComponentType = dynamic(() => import("~/marketing/components/homepage/side-by-side"), {
  loading: (): JSX.Element => (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <Skeleton className="h-[400px] w-full rounded-lg" />
      </div>
    </div>
  ),
});

const AudienceSegments: ComponentType = dynamic(
  () => import("~/marketing/components/homepage/audience-segments"),
  {
    loading: (): JSX.Element => (
      <div className="container space-y-8 px-4 py-12 md:px-6">
        <Skeleton className="mx-auto h-10 w-2/3 max-w-lg" />
        <Skeleton className="mx-auto h-6 w-full max-w-xl" />
        <div className="grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-80 rounded-xl" />
          ))}
        </div>
      </div>
    ),
  }
);

const MarketingCards: ComponentType = dynamic(
  () => import("~/marketing/components/homepage/marketing-cards"),
  {
    loading: (): JSX.Element => (
      <div className="flex w-full flex-col items-center py-12 lg:w-[75%]">
        <Skeleton className="mb-8 h-10 w-1/2" />
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-40 rounded-md" />
          ))}
        </div>
      </div>
    ),
  }
);

const CoachingBenefits: ComponentType = dynamic(
  () => import("~/marketing/components/homepage/coaching-benefits"),
  {
    loading: (): JSX.Element => (
      <div className="w-full space-y-8 py-20">
        <Skeleton className="mx-auto h-10 w-2/3 max-w-md" />
        <div className="container grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    ),
  }
);

const BusinessSolutions: ComponentType = dynamic(
  () => import("~/marketing/components/homepage/business-solutions"),
  {
    loading: (): JSX.Element => (
      <div className="container grid gap-12 px-4 py-12 md:grid-cols-2 md:px-6">
        <div className="space-y-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-[388px] w-full rounded-xl" />
      </div>
    ),
  }
);

const FAQ: ComponentType = dynamic(
  () =>
    import("~/marketing/components/homepage/faq").then((mod) => ({
      default: mod.FAQ,
    })),
  {
    loading: (): JSX.Element => (
      <div className="mx-auto w-full max-w-4xl space-y-4 px-4 py-12">
        <Skeleton className="mx-auto h-10 w-1/2" />
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-md" />
        ))}
      </div>
    ),
  }
);

export default function MarketingHomeView(): JSX.Element {
  return (
    <div className="flex w-full flex-col items-center pb-16">
      <Suspense
        fallback={
          <div className="mx-auto mt-[3rem] w-full max-w-6xl px-4">
            <Skeleton className="h-[480px] w-full rounded-xl" />
          </div>
        }>
        <HeroSection />
      </Suspense>

      <div className="my-16 w-full">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-6">
              <Skeleton className="h-[400px] w-full rounded-lg" />
            </div>
          }>
          <SideBySide />
        </Suspense>
      </div>

      <div className="my-16 w-full">
        <Suspense
          fallback={
            <div className="container px-4 md:px-6">
              <div className="grid gap-8 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-80 rounded-xl" />
                ))}
              </div>
            </div>
          }>
          <AudienceSegments />
        </Suspense>
      </div>

      <div className="my-16 flex w-full justify-center px-4">
        <Suspense
          fallback={
            <div className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-40 rounded-md" />
              ))}
            </div>
          }>
          <MarketingCards />
        </Suspense>
      </div>

      <div className="my-16 w-full">
        <Suspense
          fallback={
            <div className="container grid gap-8 py-20 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-48 rounded-xl" />
              ))}
            </div>
          }>
          <CoachingBenefits />
        </Suspense>
      </div>

      <div className="my-16 w-full">
        <Suspense
          fallback={
            <div className="container px-4 md:px-6">
              <Skeleton className="h-[400px] w-full rounded-xl" />
            </div>
          }>
          <BusinessSolutions />
        </Suspense>
      </div>

      <div className="my-16 w-full">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl space-y-3 px-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          }>
          <FAQ />
        </Suspense>
      </div>
    </div>
  );
}

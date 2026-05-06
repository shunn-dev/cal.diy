"use client";

import classNames from "@calcom/ui/classNames";
import { Avatar, AvatarFallback, AvatarImage } from "@coss/ui/components/avatar";
import { Badge } from "@coss/ui/components/badge";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@coss/ui/components/card";
import { Separator } from "@coss/ui/components/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@coss/ui/components/tabs";
import { Star } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockCoaches } from "~/marketing/lib/mock-data/coaches";

const MOCK_REVIEWS = [
  {
    id: "r1",
    reviewer: "Alex M.",
    rating: 5,
    text: "Crystal-clear frameworks and accountability. My pipeline doubled in 90 days.",
  },
  {
    id: "r2",
    reviewer: "Jordan K.",
    rating: 5,
    text: "Practical, no-fluff coaching. Every session had an action plan I could run with immediately.",
  },
  {
    id: "r3",
    reviewer: "Taylor R.",
    rating: 4,
    text: "Great energy and deep market knowledge. Would book again for negotiation prep.",
  },
] as const;

function StarRating({ rating, className }: { rating: number; className?: string }): JSX.Element {
  const rounded = Math.round(rating);
  return (
    <div
      role="img"
      className={classNames("flex items-center gap-0.5", className)}
      aria-label={`${rating} out of 5 stars`}>
      {([1, 2, 3, 4, 5] as const).map((position) => {
        const filled = position <= rounded;
        return (
          <Star
            key={position}
            className={classNames(
              "size-5 shrink-0",
              filled && "fill-amber-400 text-amber-400",
              !filled && "text-muted-foreground/35"
            )}
          />
        );
      })}
      <span className="ml-2 text-muted-foreground text-sm tabular-nums">{rating.toFixed(1)}</span>
    </div>
  );
}

function ReviewStars({ rating }: { rating: number }): JSX.Element {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {([1, 2, 3, 4, 5] as const).map((position) => {
        const filled = position <= rating;
        return (
          <Star
            key={position}
            className={classNames(
              "size-3.5 shrink-0",
              filled && "fill-amber-400 text-amber-400",
              !filled && "text-muted-foreground/35"
            )}
          />
        );
      })}
    </div>
  );
}

export interface CoachProfileViewProps {
  slug: string;
}

export default function CoachProfileView({ slug }: CoachProfileViewProps): JSX.Element {
  const coach = mockCoaches.find((c) => c.slug === slug);

  if (!coach) {
    notFound();
  }

  const initials = `${coach.firstName[0] ?? ""}${coach.lastName[0] ?? ""}`;

  return (
    <div className="min-h-full w-full bg-background">
      <header className="border-b bg-muted/20">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:gap-10">
          <Avatar className="size-[120px] shrink-0 ring-2 ring-border">
            <AvatarImage src={coach.profileImageUrl} alt="" />
            <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-3">
            <h1 className="font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
              {coach.firstName} {coach.lastName}
            </h1>
            <StarRating rating={coach.averageRating} />
            <p className="text-muted-foreground text-sm">
              <span className="font-medium text-foreground">{coach.totalSessions.toLocaleString()}</span>{" "}
              coaching sessions completed
            </p>
            <Link
              href={`/booking/${coach.slug}`}
              className={classNames(buttonVariants({ size: "lg" }), "inline-flex w-full sm:w-auto")}>
              Book a Session
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-10">
        <Tabs defaultValue="about" className="gap-6">
          <TabsList variant="underline" className="w-full justify-start sm:w-auto">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">{coach.bio}</p>
                <Separator />
                <div>
                  <h3 className="mb-3 font-medium text-foreground text-sm">Specialties</h3>
                  <ul className="list-inside list-disc space-y-1 text-muted-foreground text-sm">
                    {coach.specialties.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 font-medium text-foreground text-sm">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {coach.coachSkills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4">
            {MOCK_REVIEWS.map((review) => (
              <Card key={review.id}>
                <CardHeader className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-base">{review.reviewer}</CardTitle>
                    <ReviewStars rating={review.rating} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{review.text}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

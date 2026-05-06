"use client";

import classNames from "@calcom/ui/classNames";
import { Badge } from "@coss/ui/components/badge";
import { buttonVariants } from "@coss/ui/components/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@coss/ui/components/card";
import { Input } from "@coss/ui/components/input";
import { Separator } from "@coss/ui/components/separator";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";
import { mockCoaches } from "~/marketing/lib/mock-data/coaches";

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
              "size-3.5 shrink-0",
              filled && "fill-amber-400 text-amber-400",
              !filled && "text-muted-foreground/35"
            )}
          />
        );
      })}
      <span className="ml-1 text-muted-foreground text-xs tabular-nums">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function CoachesDirectoryView(): JSX.Element {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mockCoaches;
    return mockCoaches.filter((c) => {
      const name = `${c.firstName} ${c.lastName}`.toLowerCase();
      const bioMatch = c.bio.toLowerCase().includes(q);
      const nameMatch = name.includes(q);
      const skillsMatch = c.coachSkills.some((s) => s.toLowerCase().includes(q));
      return nameMatch || bioMatch || skillsMatch;
    });
  }, [query]);

  const isEmpty = filtered.length === 0;

  return (
    <div className="min-h-full w-full bg-background">
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h1
            className={classNames(
              TITLE_TAILWIND_CLASS,
              "font-heading font-semibold text-foreground tracking-tight"
            )}>
            Find Your Perfect Real Estate Coach
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Browse vetted Dibs coaches by expertise. Search by name, background, or skills to match your
            goals.
          </p>
          <div className="mt-8 max-w-md">
            <Input
              type="search"
              placeholder="Search by name, bio, or skills…"
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>): void => setQuery(e.target.value)}
              aria-label="Search coaches"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <Separator className="mb-10" />

        {isEmpty && (
          <p className="text-center text-muted-foreground">
            No coaches match your search. Try a different keyword.
          </p>
        )}
        {!isEmpty && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((coach) => {
              const topSkill = coach.coachSkills[0] ?? "Coach";
              return (
                <li key={coach.id}>
                  <Card className="h-full">
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                      <Image
                        src={coach.profileImageUrl}
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 shrink-0 rounded-full object-cover ring-1 ring-border"
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <CardTitle className="leading-tight">
                          {coach.firstName} {coach.lastName}
                        </CardTitle>
                        <Badge variant="secondary" className="font-normal">
                          {topSkill}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col gap-3">
                      <p className="line-clamp-3 text-muted-foreground text-sm">{coach.bio}</p>
                      <StarRating rating={coach.averageRating} />
                      <p className="text-muted-foreground text-sm">
                        <span className="font-medium text-foreground">
                          {coach.totalSessions.toLocaleString()}
                        </span>{" "}
                        sessions
                      </p>
                      <p className="font-medium text-foreground text-sm">
                        ${coach.hourlyRate}
                        <span className="font-normal text-muted-foreground">/hr</span>
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Link
                        href={`/profile/${coach.slug}`}
                        className={classNames(buttonVariants(), "w-full")}>
                        View Profile
                      </Link>
                    </CardFooter>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

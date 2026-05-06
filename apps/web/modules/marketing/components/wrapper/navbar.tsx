"use client";

import classNames from "@calcom/ui/classNames";
import { Button, buttonVariants } from "@coss/ui/components/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@coss/ui/components/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const LOGO_LIGHT_SRC = "https://utfs.io/f/vsxOYx8jne165wyeoiHgeTEz7hN19sBwDyrvKxioc2kQLnp3";
const LOGO_DARK_SRC = "https://utfs.io/f/vsxOYx8jne16qkQqNfjFkTQhZ97v4VpUzm85MASd0nWRBi3J";

function Logo(): JSX.Element {
  return (
    <>
      <Image
        src={LOGO_LIGHT_SRC}
        alt="Dibs"
        width={80}
        height={20}
        className="object-contain dark:hidden"
        priority
      />
      <Image
        src={LOGO_DARK_SRC}
        alt="Dibs"
        width={80}
        height={20}
        className="hidden object-contain dark:block"
        priority
      />
    </>
  );
}

export default function NavBar(): JSX.Element {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex w-full items-center justify-between border-b bg-background/80 p-2 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between min-[825px]:hidden">
        <Sheet>
          <SheetTrigger render={<Button size="icon" variant="ghost" aria-label="Open menu" />}>
            <Menu />
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Dibs</SheetTitle>
            </SheetHeader>
            <div className="mt-4 flex flex-col gap-3 px-6">
              <Link href="/" className={classNames(buttonVariants({ variant: "outline" }), "w-full")}>
                Home
              </Link>
              <Link href="/coaches" className={classNames(buttonVariants({ variant: "outline" }), "w-full")}>
                Find a Coach
              </Link>
              <Link
                href="/event-types"
                className={classNames(buttonVariants({ variant: "outline" }), "w-full")}>
                Dashboard
              </Link>
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center" aria-label="Home">
          <Logo />
        </Link>
      </div>

      <nav aria-label="Primary" className="hidden w-full items-center justify-between min-[825px]:flex">
        <Link href="/" className="flex items-center pl-2" aria-label="Home">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/coaches" className={buttonVariants({ variant: "ghost" })}>
            Find a Coach
          </Link>
          <Link href="/event-types" className={buttonVariants()}>
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
}

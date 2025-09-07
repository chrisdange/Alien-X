"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="pr-0">
        <div className="px-7">
          <div className="flex items-center justify-between">
            <Link
              className="flex items-center justify-center"
              href="/"
              onClick={() => setOpen(false)}
            >
              <span className="font-bold text-xl rentify-text-gradient">
                Rentify
              </span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Button>
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <Link
              className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
              href="/cars"
              onClick={() => setOpen(false)}
            >
              Browse Cars
            </Link>
            <Link
              className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
              href="/about"
              onClick={() => setOpen(false)}
            >
              About
            </Link>
            <Link
              className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
              href="/how-it-works"
              onClick={() => setOpen(false)}
            >
              How It Works
            </Link>
            <SignedIn>
              <Link
                className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
                href="/profile"
                onClick={() => setOpen(false)}
              >
                My Profile
              </Link>
              <Link
                className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
                href="/saved-cars"
                onClick={() => setOpen(false)}
              >
                Saved Cars
              </Link>
              <Link
                className="text-lg font-medium text-neutral-700 transition-colors hover:text-primary"
                href="/my-bookings"
                onClick={() => setOpen(false)}
              >
                My Bookings
              </Link>
            </SignedIn>
          </div>
          <SignedOut>
            <div className="mt-8 flex flex-col gap-4">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/sign-in" onClick={() => setOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button className="w-full rentify-button-primary" asChild>
                <Link href="/sign-up" onClick={() => setOpen(false)}>
                  Sign Up
                </Link>
              </Button>
            </div>
          </SignedOut>
        </div>
      </SheetContent>
    </Sheet>
  );
}

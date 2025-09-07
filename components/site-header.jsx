"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/mobile-nav";
import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import React from "react";
import { Heart, Calendar, CalendarCheck, User } from "lucide-react";

export function SiteHeader({ isAdminPage = false }) {
  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60${
        isAdminPage ? " border-b-4 border-purple-600" : ""
      }`}
    >
      <div className="container flex h-16 items-center">
        <Link className="flex items-center justify-center" href="/">
          <span className="font-bold text-xl rentify-text-gradient">
            Rentify
          </span>
          {isAdminPage && (
            <span className="text-xs font-light ml-2 text-purple-600 bg-purple-100 rounded px-2 py-0.5">
              admin
            </span>
          )}
        </Link>
        <nav className="hidden md:flex gap-6 ml-6">
          <Link
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-primary"
            href="/cars"
          >
            Browse Cars
          </Link>
          <Link
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-primary"
            href="/about"
          >
            About
          </Link>
          <Link
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-primary"
            href="/how-it-works"
          >
            How It Works
          </Link>
          {/* Contact link removed */}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="hidden md:flex items-center gap-2">
            {/* Saved Cars (Favorites) Icon */}
            <SignedIn>
              <Link href="/saved-cars" className="relative group">
                <Button variant="ghost" size="icon" aria-label="Saved Cars">
                  <Heart
                    className="text-pink-500 group-hover:scale-110 transition-transform"
                    fill="none"
                  />
                </Button>
              </Link>
            </SignedIn>
            {/* My Bookings Icon */}
            <SignedIn>
              <Link href="/my-bookings" className="relative group">
                <Button variant="ghost" size="icon" aria-label="My Bookings">
                  <CalendarCheck
                    className="text-blue-500 group-hover:scale-110 transition-transform"
                    fill="none"
                  />
                </Button>
              </Link>
            </SignedIn>

            {/* Reservations Icon removed */}
            {/* Admin Portal button removed - admin features only accessible on admin site */}
            <SignedOut>
              <Button
                variant="ghost"
                size="sm"
                className="hover:text-primary"
                asChild
              >
                <Link href="/sign-in">Sign In</Link>
              </Button>
              <Button size="sm" className="rentify-button-primary" asChild>
                <Link href="/sign-up">Sign Up</Link>
              </Button>
            </SignedOut>
            <SignedIn>
              <UserButton
                afterSignOutUrl="/"
                userProfileMode="navigation"
                userProfileUrl="/user-profile"
              >
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="My Profile"
                    labelIcon={<User size={16} />}
                    href="/profile"
                  />
                  <UserButton.Action label="manageAccount" />
                </UserButton.MenuItems>
              </UserButton>
            </SignedIn>
          </div>
          <div className="flex md:hidden items-center gap-2">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

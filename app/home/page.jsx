"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FeaturedCars } from "@/components/featured-cars";
import { HowItWorks } from "@/components/how-it-works";

const valueProps = [
  {
    icon: "🛡️",
    title: "Verified Hosts & Cars",
    desc: "All cars and owners are verified for your safety.",
  },
  {
    icon: "💳",
    title: "Secure Payments",
    desc: "Pay easily and securely with Paystack.",
  },
  {
    icon: "📅",
    title: "Flexible Booking",
    desc: "Book ahead or last minute, cancel anytime.",
  },
  {
    icon: "📞",
    title: "24/7 Support",
    desc: "We’re here to help, day or night.",
  },
  {
    icon: "💸",
    title: "No Hidden Fees",
    desc: "Transparent pricing, no surprises.",
  },
];

const testimonials = [
  {
    name: "Ada O.",
    text: "Rentify made my trip so easy! The car was perfect and the process was seamless.",
    rating: 5,
  },
  {
    name: "Chinedu E.",
    text: "Great selection, great prices, and amazing support. Highly recommend!",
    rating: 5,
  },
  {
    name: "Fatima S.",
    text: "I love how simple it is to book and pay. Will use again!",
    rating: 4,
  },
];

const faqs = [
  {
    q: "What documents do I need to rent a car?",
    a: "You’ll need a valid driver’s license, a government-issued ID, and proof of insurance.",
  },
  {
    q: "How do I pay for my booking?",
    a: "All payments are processed securely via Paystack.",
  },
  {
    q: "Can I cancel my booking?",
    a: "Yes, you can cancel anytime before your rental starts. See our cancellation policy for details.",
  },
  {
    q: "Is there a deposit required?",
    a: "Some cars may require a refundable security deposit. Details are shown at checkout.",
  },
];

export default function Home() {
  const router = useRouter();
  const [heroStart, setHeroStart] = useState("");
  const [heroEnd, setHeroEnd] = useState("");
  const [heroType, setHeroType] = useState("all");

  return (
    <div className="flex flex-col min-h-screen theme-transition">
      <main className="flex-1">
        {/* Enhanced Hero Section */}
        <section className="rentify-section relative overflow-hidden">
          <video
            src="/video/mycarvideo.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
            poster="https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=600&q=80"
            style={{ pointerEvents: "none" }}
          >
            Sorry, your browser does not support embedded videos.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/40 z-10 pointer-events-none" />

          {/* Modern floating elements */}
          <div className="absolute inset-0 z-15 pointer-events-none">
            <div className="absolute top-20 left-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-float"></div>
            <div
              className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl animate-float"
              style={{ animationDelay: "2s" }}
            ></div>
            <div
              className="absolute top-1/3 right-1/4 w-16 h-16 bg-accent/10 rounded-full blur-xl animate-float"
              style={{ animationDelay: "4s" }}
            ></div>
          </div>

          <div className="rentify-container relative z-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center min-h-[70vh]">
              <div className="space-y-8 rentify-card p-10 animate-fade-in-up">
                {/* Live activity indicator */}
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-accent/10 dark:bg-accent/20 rounded-full text-accent font-semibold text-sm">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <span>🚗 23 cars booked in the last hour</span>
                </div>

                <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-neutral-900 dark:text-neutral-50 leading-tight">
                  Rent the Perfect Car for Your{" "}
                  <span className="rentify-text-gradient">Journey</span>
                </h1>
                <p className="text-neutral-600 text-xl md:text-2xl dark:text-neutral-300 leading-relaxed">
                  Choose from{" "}
                  <span className="font-bold text-primary dark:text-primary">
                    500+ premium vehicles
                  </span>{" "}
                  for rent by verified hosts. Find the perfect car for every
                  adventure.
                </p>

                {/* Enhanced CTAs */}
                <div className="flex flex-col sm:flex-row gap-6 pt-6">
                  <Link
                    href="/cars"
                    className="rentify-button-primary group relative inline-flex items-center justify-center text-xl"
                  >
                    <span className="relative z-10">Browse Cars</span>
                    <svg
                      className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </Link>
                  <button
                    onClick={() => {
                      const howItWorksSection =
                        document.querySelector("#how-it-works");
                      if (howItWorksSection) {
                        howItWorksSection.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }
                    }}
                    className="inline-flex items-center px-6 py-4 rounded-2xl border-2 border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 font-semibold text-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                  >
                    <svg
                      className="mr-2 w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    How It Works
                  </button>
                </div>

                {/* Trust indicators */}
                <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                    <div className="flex -space-x-2">
                      <img
                        className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-900"
                        src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face"
                        alt="Customer"
                      />
                      <img
                        className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-900"
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                        alt="Customer"
                      />
                      <img
                        className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-900"
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
                        alt="Customer"
                      />
                    </div>
                    <span>
                      <span className="font-bold">10,000+</span> happy customers
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-1">
                      <span className="font-bold">4.9</span> rating
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 3. Featured Cars */}
        <FeaturedCars />
        {/* 4. How It Works */}
        <HowItWorks />
        {/* Enhanced Why Choose Us / Value Props */}
        <section className="rentify-section bg-gradient-subtle dark:bg-gradient-to-br dark:from-neutral-950 dark:to-neutral-900">
          <div className="rentify-container">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 dark:bg-primary/20 rounded-full text-primary font-semibold text-sm mb-6">
                ✨ Why Choose Us
              </div>
              <h2 className="rentify-heading rentify-text-gradient mb-6">
                Why Choose Rentify?
              </h2>
              <p className="rentify-subheading">
                Experience the future of car rentals with our innovative
                features designed for your convenience
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {valueProps.map((v, i) => (
                <div
                  key={i}
                  className="group rentify-card p-8 text-center animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  {/* Icon container with modern styling */}
                  <div className="relative mb-8">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                      <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                        {v.icon}
                      </div>
                    </div>
                    {/* Floating accent */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-accent rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"></div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 group-hover:text-primary transition-colors duration-300">
                    {v.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed">
                    {v.desc}
                  </p>

                  {/* Bottom accent line */}
                  <div className="mt-6 h-1 w-0 bg-gradient-primary rounded-full mx-auto group-hover:w-16 transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* 6. Customer Testimonials */}
        <section className="rentify-section bg-white dark:bg-neutral-950">
          <div className="rentify-container">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-accent/10 dark:bg-accent/20 rounded-full text-accent font-semibold text-sm mb-6">
                💬 Testimonials
              </div>
              <h2 className="rentify-heading rentify-text-gradient mb-6">
                What Our Customers Say
              </h2>
              <p className="rentify-subheading">
                Join thousands of satisfied customers who trust Rentify for
                their car rental needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="group rentify-card p-8 text-center animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div className="text-3xl mb-2">
                    {"★".repeat(t.rating)}
                    <span className="text-neutral-400">
                      {"★".repeat(5 - t.rating)}
                    </span>
                  </div>
                  <p className="text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed text-lg italic">
                    “{t.text}”
                  </p>
                  <div className="font-semibold text-primary">{t.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Enhanced Call to Action */}
        <section className="w-full py-12 md:py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-pink-600/90"></div>

          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse-slow"></div>
            <div
              className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse-slow"
              style={{ animationDelay: "1s" }}
            ></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-bounce-gentle"></div>
          </div>

          <div className="container px-4 md:px-6 flex flex-col items-center justify-center text-center relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in-up">
              Ready to Hit the Road?
            </h2>
            <p
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join thousands of satisfied customers and experience the future of
              car rentals. Find the perfect car and book in minutes.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Link
                href="/cars"
                className="group relative inline-flex items-center px-12 py-5 rounded-2xl bg-white text-blue-600 font-bold text-xl shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <span className="relative z-10">Browse Cars Now</span>
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <button className="inline-flex items-center px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <svg
                  className="mr-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Watch Demo
              </button>
            </div>

            {/* Live activity indicator */}
            <div
              className="mt-8 flex items-center justify-center gap-2 text-white/80 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm md:text-base">
                <span className="font-semibold">89</span> people booked a car in
                the last hour
              </span>
            </div>
          </div>
        </section>
        {/* 8. FAQ / Help Section */}
        <section className="w-full py-12 md:py-16 lg:py-24 bg-white dark:bg-neutral-950">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-8 rentify-text-gradient">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-neutral-100 dark:bg-neutral-900 rounded-xl shadow p-6"
                >
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* 9. Footer (already present, can enhance if needed) */}
      </main>
      <footer className="border-t py-6 md:py-8 bg-neutral-50 dark:bg-neutral-950 dark:border-neutral-800">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <h3 className="text-lg font-medium rentify-text-gradient">
                Rentify
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Rent the perfect car for your next adventure.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-200">
                Company
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Press
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-200">
                Support
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Safety
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Cancellation Options
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-200">
                Legal
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="/terms-of-service"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-neutral-600 hover:text-primary transition-colors dark:text-neutral-400 dark:hover:text-primary"
                    href="#"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
            © 2025 Rentify. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

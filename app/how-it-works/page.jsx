"use client";
import { useState } from "react";
import { howItWorksFaqs } from "./faqs";

const steps = [
  {
    title: "Browse Cars",
    icon: "🚗",
    desc: "Explore our wide selection of cars, filter by type, price, and features to find your perfect ride.",
  },
  {
    title: "Book Instantly",
    icon: "⚡",
    desc: "Select your dates, provide delivery details, and upload required documents. Booking is fast and secure.",
  },
  {
    title: "Get Approved",
    icon: "✅",
    desc: "Our team reviews your booking and documents. You’ll receive a confirmation email once approved.",
  },
  {
    title: "Pick Up or Get Delivery",
    icon: "📦",
    desc: "Pick up your car at the location or have it delivered to your address.",
  },
  {
    title: "Enjoy Your Ride",
    icon: "🎉",
    desc: "Drive with peace of mind. Our support team is available if you need help during your rental.",
  },
  {
    title: "Return Easily",
    icon: "🔄",
    desc: "Return the car at the agreed location and time. Rate your experience and book again anytime!",
  },
];

const testimonials = [
  {
    name: "Ngozi A.",
    text: "Booking was so easy and the car was perfect! Highly recommend Rentify.",
  },
  {
    name: "Tunde O.",
    text: "Loved the instant approval and delivery option. Will use again!",
  },
];

export default function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 md:px-0 animate-fadein">
      <h1 className="text-4xl font-bold mb-6 rentify-gradient">How It Works</h1>
      {/* Interactive Stepper */}
      <div className="flex flex-col gap-8 mb-10">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 shadow-md bg-white/80 dark:bg-neutral-900/80 border-l-4 ${
              activeStep === i
                ? "border-primary scale-105"
                : "border-transparent"
            }`}
            onMouseEnter={() => setActiveStep(i)}
            onFocus={() => setActiveStep(i)}
            tabIndex={0}
            style={{ cursor: "pointer" }}
          >
            <span className="text-3xl select-none" aria-hidden>
              {step.icon}
            </span>
            <div>
              <div className="font-semibold text-lg mb-1 text-primary">
                {i + 1}. {step.title}
              </div>
              <div className="text-neutral-700 dark:text-neutral-200">
                {step.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* CTA */}
      <div className="flex justify-center mb-12">
        <a
          href="/cars"
          className="rounded-full px-8 py-3 text-lg font-bold rentify-gradient-btn text-white shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-0"
        >
          Browse Cars
        </a>
      </div>
      {/* FAQ Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">FAQs</h2>
        <div className="space-y-4">
          {howItWorksFaqs.map((faq, i) => (
            <details
              key={i}
              className="bg-white/70 dark:bg-neutral-900/70 rounded-lg p-4 shadow"
            >
              <summary className="font-semibold cursor-pointer text-primary">
                {faq.question}
              </summary>
              <div className="mt-2 text-neutral-700 dark:text-neutral-200">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">
          What Our Users Say
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/80 dark:bg-neutral-900/80 rounded-xl p-6 shadow flex flex-col gap-2 border-l-4 border-primary"
            >
              <div className="text-neutral-700 dark:text-neutral-200 italic">
                “{t.text}”
              </div>
              <div className="font-semibold text-primary mt-2">- {t.name}</div>
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
        .rentify-gradient {
          background: linear-gradient(90deg, #2563eb 0%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-fill-color: transparent;
        }
        .rentify-gradient-btn {
          background: linear-gradient(90deg, #6b7280 0%, #374151 100%);
        }
        .animate-fadein {
          animation: fadein 1s;
        }
        @keyframes fadein {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
      {/* Footer */}
      <footer className="mt-16 border-t pt-8 text-center text-neutral-500 dark:text-neutral-400 text-sm">
        <div className="mb-2">
          &copy; {new Date().getFullYear()} Rentify. All rights reserved.
        </div>
        <div className="flex justify-center gap-4 mb-2">
          <a href="/about" className="hover:underline">
            About
          </a>
          <a href="/how-it-works" className="hover:underline">
            How It Works
          </a>
          <a href="/contact" className="hover:underline">
            Contact
          </a>
        </div>
        <div>
          Made with <span className="text-primary">&#10084;</span> in Nigeria
        </div>
      </footer>
    </div>
  );
}

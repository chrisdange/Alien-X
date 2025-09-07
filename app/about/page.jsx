"use client";
import { team } from "./team";
import Link from "next/link";

const values = [
  {
    title: "Customer First",
    desc: "We put our users at the heart of every decision.",
  },
  {
    title: "Trust & Security",
    desc: "Your safety and privacy are our top priorities.",
  },
  {
    title: "Innovation",
    desc: "We embrace technology to make car rental seamless.",
  },
  {
    title: "Flexibility",
    desc: "We adapt to your needs, not the other way around.",
  },
];

const timeline = [
  {
    year: "2022",
    event: "Rentify founded with a vision for modern car rentals.",
  },
  {
    year: "2023",
    event: "Launched platform and reached 1,000+ bookings.",
  },
  {
    year: "2024",
    event: "Expanded fleet and introduced instant booking.",
  },
  {
    year: "2025",
    event: "Awarded 'Best Mobility Startup' and surpassed 10,000 users.",
  },
];

const press = [
  {
    outlet: "TechCrunch",
    quote: "Rentify is redefining car rentals for the digital age.",
  },
  {
    outlet: "The Verge",
    quote: "A seamless, secure, and flexible rental experience.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 md:px-0 animate-fadein">
      <h1 className="text-4xl font-bold mb-6 rentify-gradient">
        About Rentify
      </h1>
      <p className="text-lg text-neutral-800 dark:text-neutral-200 mb-6">
        Rentify (Rentflix) is a modern car rental platform designed to make
        renting a car fast, easy, and secure. Our mission is to connect people
        with the perfect vehicle for every journey—whether it’s a weekend
        getaway, a business trip, or a special occasion.
      </p>
      {/* Mission & Values */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">
          Our Mission & Values
        </h2>
        <ul className="grid md:grid-cols-2 gap-6">
          {values.map((v) => (
            <li
              key={v.title}
              className="bg-white/80 dark:bg-neutral-900/80 rounded-xl p-5 shadow border-l-4 border-primary"
            >
              <div className="font-semibold text-primary mb-1">{v.title}</div>
              <div className="text-neutral-700 dark:text-neutral-200">
                {v.desc}
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* Timeline/Story */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">Our Story</h2>
        <div className="relative pl-12">
          <div className="absolute left-5 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-orange-400 rounded-full"></div>
          <ol className="space-y-12">
            {timeline.map((t, i) => (
              <li
                key={i}
                className="relative flex items-center group min-h-[60px]"
              >
                <span
                  className="absolute left-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white border-4 border-white dark:border-neutral-900 shadow-lg font-bold text-lg group-hover:scale-110 transition-transform z-10"
                  style={{ top: 0 }}
                >
                  {t.year}
                </span>
                <div className="ml-16 p-6 bg-white/90 dark:bg-neutral-900/80 rounded-xl shadow border-l-4 border-primary group-hover:bg-primary/10 transition-all">
                  <div className="font-semibold text-primary mb-1">
                    {t.event}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {/* Team Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">
          Meet the Team
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center bg-white/80 dark:bg-neutral-900/80 rounded-xl p-5 shadow"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-primary"
              />
              <div className="font-semibold text-primary">{member.name}</div>
              <div className="text-sm text-neutral-700 dark:text-neutral-200 mb-1">
                {member.role}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 text-center">
                {member.bio}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Press & Awards */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 rentify-gradient">
          Press & Awards
        </h2>
        <div className="space-y-4">
          {press.map((p, i) => (
            <div
              key={i}
              className="bg-white/80 dark:bg-neutral-900/80 rounded-xl p-4 shadow border-l-4 border-primary"
            >
              <span className="font-semibold text-primary">{p.outlet}:</span>{" "}
              <span className="italic">“{p.quote}”</span>
            </div>
          ))}
        </div>
      </div>
      {/* CTA */}
      <div className="flex justify-center mb-12">
        <Link
          href="/contact"
          className="rounded-full px-8 py-3 text-lg font-bold rentify-gradient-btn text-white shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-0"
        >
          Contact Us
        </Link>
      </div>
      <style jsx global>{`
        .rentify-gradient {
          background: linear-gradient(90deg, #6b7280 0%, #374151 100%);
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

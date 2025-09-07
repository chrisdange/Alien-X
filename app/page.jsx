// --- Enhanced Introduction/Landing Page ---
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const features = [
  {
    title: "Book Ahead",
    desc: "Reserve your car in advance and plan your trips with confidence.",
    icon: "📅",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Secure Payments",
    desc: "All transactions are protected and processed via Paystack.",
    icon: "💳",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Admin Dashboard",
    desc: "Admins manage users, cars, bookings, and payments with ease.",
    icon: "🛠️",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Verified Pickups",
    desc: "Document verification and email confirmation for every booking.",
    icon: "✅",
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    title: "Modern UI/UX",
    desc: "Beautiful, responsive, and accessible design for all devices.",
    icon: "✨",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
  },
];

const testimonials = [
  {
    name: "Ada Okafor",
    role: "Business Executive",
    text: "Rentify made my business trip seamless! The car was perfect and the process was incredibly smooth.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Chinedu Emeka",
    role: "Travel Blogger",
    text: "Amazing selection of cars and transparent pricing. The customer support team is outstanding!",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Fatima Suleiman",
    role: "Marketing Manager",
    text: "I love how simple it is to book and pay. The verification process gives me confidence in the service.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

const stats = [
  { number: "10,000+", label: "Happy Customers", icon: "👥" },
  { number: "500+", label: "Cars Available", icon: "🚗" },
  { number: "50+", label: "Cities Covered", icon: "🏙️" },
  { number: "24/7", label: "Customer Support", icon: "📞" },
];

export default function IntroductionPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden theme-transition">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-300/10 to-purple-300/10 rounded-full blur-3xl animate-bounce-gentle"></div>
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 w-full relative z-10">
        {/* Live Stats Banner */}
        <div
          className={`mb-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="glass-card bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-xl border border-neutral-200/60 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
              <span className="text-neutral-700 font-semibold">
                {stats[currentStat].icon} {stats[currentStat].number}{" "}
                {stats[currentStat].label}
              </span>
            </div>
          </div>
        </div>

        {/* Enhanced Tagline & CTA */}
        <section
          className={`max-w-4xl mx-auto mt-8 mb-12 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 text-neutral-900 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-fade-in-up drop-shadow-lg">
              Car Rentals,
            </span>
            <br />
            <span
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-fade-in-up drop-shadow-lg"
              style={{ animationDelay: "0.2s" }}
            >
              Reimagined
            </span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-neutral-700 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
            Join{" "}
            <span className="font-bold text-primary bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              10,000+ happy customers
            </span>{" "}
            in the modern car rental experience. Book, pay, and drive with
            complete confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/home"
              className="group relative inline-flex items-center px-12 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-blue-500/20"
            >
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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
            <Link
              href="#how-it-works"
              className="inline-flex items-center px-8 py-4 rounded-2xl border-2 border-neutral-300 text-neutral-700 font-semibold text-lg hover:bg-neutral-100 hover:border-neutral-400 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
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
            </Link>
          </div>
        </section>

        {/* Enhanced Features Overview */}
        <section
          className={`w-full max-w-6xl mx-auto mb-20 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
              Why Choose Rentify?
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Experience the future of car rentals with our innovative features
              designed for your convenience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, index) => (
              <div
                key={f.title}
                className={`group relative overflow-hidden ${f.bgColor} backdrop-blur-sm rounded-3xl shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 p-8 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up`}
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}
                ></div>

                {/* Icon with animation */}
                <div className="relative z-10 text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {f.title}
                  </h3>
                  <p className="text-neutral-700 dark:text-neutral-300 text-base leading-relaxed group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors duration-300">
                    {f.desc}
                  </p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div
                  className="absolute bottom-4 left-4 w-6 h-6 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ transitionDelay: "0.1s" }}
                ></div>
              </div>
            ))}
          </div>
        </section>

        {/* Enhanced How It Works */}
        <section
          className={`w-full max-w-6xl mx-auto mb-20 transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          id="how-it-works"
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
              How It Works
            </h3>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Get on the road in just 4 simple steps
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-16 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 dark:from-blue-800 dark:via-purple-800 dark:to-pink-800"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
              {[
                {
                  step: "01",
                  icon: "🔎",
                  title: "Browse Cars",
                  desc: "Find the perfect car for your needs from our extensive collection.",
                  color: "from-blue-500 to-blue-600",
                  bgColor: "bg-blue-50 dark:bg-blue-900/20",
                },
                {
                  step: "02",
                  icon: "💳",
                  title: "Book & Pay",
                  desc: "Reserve and pay securely online with our trusted payment system.",
                  color: "from-purple-500 to-purple-600",
                  bgColor: "bg-purple-50 dark:bg-purple-900/20",
                },
                {
                  step: "03",
                  icon: "📧",
                  title: "Confirm Pickup",
                  desc: "Verify documents and confirm your booking via email notification.",
                  color: "from-pink-500 to-pink-600",
                  bgColor: "bg-pink-50 dark:bg-pink-900/20",
                },
                {
                  step: "04",
                  icon: "🚗",
                  title: "Enjoy the Ride",
                  desc: "Pick up your car and hit the road for your amazing journey!",
                  color: "from-orange-500 to-orange-600",
                  bgColor: "bg-orange-50 dark:bg-orange-900/20",
                },
              ].map((item, index) => (
                <div
                  key={item.step}
                  className={`relative group animate-fade-in-up`}
                  style={{ animationDelay: `${0.9 + index * 0.2}s` }}
                >
                  {/* Step number circle */}
                  <div
                    className={`relative z-10 mx-auto w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-lg shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.step}
                    <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`${item.bgColor} backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300`}
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h4 className="text-xl font-bold mb-2 text-neutral-900 dark:text-neutral-100">
                      {item.title}
                    </h4>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Arrow connector for mobile */}
                  {index < 3 && (
                    <div className="md:hidden flex justify-center mt-4 mb-4">
                      <svg
                        className="w-6 h-6 text-neutral-400 animate-bounce"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Car Showcase */}
        <section
          className={`w-full max-w-6xl mx-auto mb-20 transition-all duration-1000 delay-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
              Our Premium Fleet
            </h3>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Choose from our carefully curated selection of vehicles for every
              occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                image: "/cars/1751332998446_2017FOS10000201.jpg",
                name: "Luxury Sedan",
                category: "Executive",
                price: "₦15,000",
                features: ["Leather Seats", "GPS", "AC"],
                rating: 4.9,
              },
              {
                image:
                  "/cars/1751379804367_photo-1621007947382-bb3c3994e3fb.avif",
                name: "Sports Coupe",
                category: "Performance",
                price: "₦25,000",
                features: ["Turbo Engine", "Sport Mode", "Premium Audio"],
                rating: 4.8,
              },
              {
                image:
                  "/cars/1751380042211_photo-1606664515524-ed2f786a0bd6.avif",
                name: "Family SUV",
                category: "Comfort",
                price: "₦18,000",
                features: ["7 Seats", "Safety Plus", "Cargo Space"],
                rating: 4.7,
              },
              {
                image:
                  "/cars/1751382221549_004-2024-ford-mustang-dark-horse.avif",
                name: "Muscle Car",
                category: "Adventure",
                price: "₦30,000",
                features: ["V8 Engine", "Racing Stripes", "Manual"],
                rating: 5.0,
              },
            ].map((car, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden bg-white dark:bg-neutral-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up`}
                style={{ animationDelay: `${1.2 + index * 0.1}s` }}
              >
                {/* Image container */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold text-neutral-900 dark:text-neutral-100 shadow-lg">
                    {car.price}/day
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4 bg-blue-500/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    {car.category}
                  </div>

                  {/* Hover overlay content */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <div className="flex flex-wrap gap-1">
                      {car.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {car.name}
                    </h4>
                    <div className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {car.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                    Starting from{" "}
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {car.price}
                    </span>{" "}
                    per day
                  </p>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-2 px-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Cars CTA */}
          <div className="text-center mt-12">
            <Link
              href="/cars"
              className="inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-neutral-100 dark:to-neutral-300 text-white dark:text-neutral-900 font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              View All Cars
              <svg
                className="ml-2 w-5 h-5"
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
          </div>
        </section>

        {/* Enhanced Testimonials Section */}
        <section
          className={`w-full max-w-6xl mx-auto mb-20 transition-all duration-1000 delay-1200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
              What Our Customers Say
            </h3>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Rentify for their
              car rental needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`group relative bg-white dark:bg-neutral-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 p-8 border border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up`}
                style={{ animationDelay: `${1.4 + index * 0.2}s` }}
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6 text-4xl text-blue-500/20 group-hover:text-blue-500/40 transition-colors duration-300">
                  "
                </div>

                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed text-lg italic">
                  "{testimonial.text}"
                </p>

                {/* Customer info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700 group-hover:border-blue-500 transition-colors duration-300"
                  />
                  <div>
                    <h4 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Decorative gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Trust Indicators & Stats */}
        <section
          className={`w-full max-w-6xl mx-auto mb-20 transition-all duration-1000 delay-1400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-neutral-900 dark:to-neutral-800 rounded-3xl p-12 border border-neutral-200/50 dark:border-neutral-700/50">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">
                Trusted by Thousands
              </h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Join our growing community of satisfied customers
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`text-center group animate-fade-in-up`}
                  style={{ animationDelay: `${1.6 + index * 0.1}s` }}
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                    {stat.number}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-semibold">Verified Reviews</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-semibold">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold">24/7 Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Final CTA */}
        <section
          className={`mb-20 transition-all duration-1000 delay-1600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-pink-600/90"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-bold mb-4">
                Ready to Hit the Road?
              </h3>
              <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
                Join thousands of satisfied customers and experience the future
                of car rentals today
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/cars"
                  className="group relative inline-flex items-center px-12 py-5 rounded-2xl bg-white text-blue-600 font-bold text-xl shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  <span className="relative z-10">Start Renting Now</span>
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
                <Link
                  href="/home"
                  className="inline-flex items-center px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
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
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  Explore Features
                </Link>
              </div>

              {/* Live activity indicator */}
              <div className="mt-8 flex items-center justify-center gap-2 text-white/80">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">
                  <span className="font-semibold">127</span> people booked a car
                  in the last 24 hours
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Enhanced Footer */}
      <footer className="relative bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 text-white py-16 border-t border-neutral-700 dark:border-neutral-800 theme-transition">
        {/* Subtle background pattern for dark mode */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand section */}
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 dark:from-blue-300 dark:to-purple-300 bg-clip-text text-transparent">
                Rentify
              </h3>
              <p className="text-neutral-300 dark:text-neutral-400 mb-6 text-lg leading-relaxed">
                The modern car rental marketplace that connects you with the
                perfect vehicle for every journey. Experience seamless booking,
                secure payments, and exceptional service.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/cars"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Browse Cars
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/terms-of-service"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    Safety
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-neutral-400 mb-4 md:mb-0">
              &copy; 2025 Rentify. All rights reserved. Made with ❤️ for car
              enthusiasts.
            </div>
            <div className="flex items-center gap-4 text-neutral-400">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

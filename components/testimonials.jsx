import Image from "next/image";
import { Star } from "lucide-react";

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "Business Traveler",
    image: "/images/avatars/photo-1472099645785-5658abf4ff4e.avif",
    content:
      "Rentify made my business trip so much easier. The car was clean, well-maintained, and the pickup process was seamless. I'll definitely be using this service again for my future trips.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Family Vacation",
    image: "/images/avatars/photo-1507003211169-0a1dd7228f2d.avif",
    content:
      "We rented an SUV for our family vacation and it was perfect! The car was spacious, comfortable, and great for our road trip. The booking process was straightforward and customer service was excellent.",
    rating: 5,
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Weekend Getaway",
    image: "/images/avatars/photo-1519244703995-f4e0f30006d5.avif",
    content:
      "I wanted something special for a weekend getaway with my partner, and Rentify delivered! The luxury car we rented was amazing and made our trip even more memorable.",
    rating: 4,
  },
  {
    id: 4,
    name: "Michael Chen",
    role: "City Explorer",
    image: "/images/avatars/photo-1472099645785-5658abf4ff4e.avif",
    content:
      "The compact car I rented was perfect for navigating city streets and finding parking. The fuel efficiency saved me money, and the rental process was quick and hassle-free.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white dark:bg-neutral-950">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary dark:bg-primary/20">
              Testimonials
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-neutral-900 dark:text-neutral-50">
              What Our Customers Say
            </h2>
            <p className="mx-auto max-w-[700px] text-neutral-600 md:text-lg dark:text-neutral-300">
              Don't just take our word for it. Here's what our customers have to
              say about their rental experiences.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col p-6 bg-neutral-50 rounded-xl border border-neutral-200 shadow-sm rentify-card-hover dark:bg-neutral-900 dark:border-neutral-800"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <div className="flex mt-4 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? "fill-primary text-primary"
                        : "fill-neutral-200 text-neutral-200 dark:fill-neutral-700 dark:text-neutral-700"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2 text-neutral-600 flex-1 dark:text-neutral-300">
                {testimonial.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

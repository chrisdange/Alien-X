"use client";
import { useEffect, useState, useRef } from "react";
import Script from "next/script";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { Heart, Share2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

// Carousel for images
function ImageCarousel({ images }) {
  const [current, setCurrent] = useState(0);
  const total = images.length;
  const next = () => setCurrent((c) => (c + 1) % total);
  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  if (!images || images.length === 0)
    return (
      <div className="h-80 w-full bg-neutral-200 dark:bg-neutral-800 rounded-xl flex items-center justify-center">
        <span className="text-neutral-500">No images</span>
      </div>
    );
  return (
    <div className="relative w-full h-80 rounded-xl overflow-hidden">
      <Image
        src={images[current]}
        alt={`Car image ${current + 1}`}
        fill
        className="object-cover rounded-xl"
        unoptimized={true}
        priority={true}
      />
      {total > 1 && (
        <>
          <button
            aria-label="Previous image"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 dark:bg-neutral-900/70 rounded-full p-2 shadow hover:bg-white/90 dark:hover:bg-neutral-900/90 z-10"
          >
            &#8592;
          </button>
          <button
            aria-label="Next image"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 dark:bg-neutral-900/70 rounded-full p-2 shadow hover:bg-white/90 dark:hover:bg-neutral-900/90 z-10"
          >
            &#8594;
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <span
                key={i}
                className={`inline-block w-2 h-2 rounded-full ${i === current ? "bg-primary" : "bg-neutral-400/50"} mx-0.5`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Move useFavorite outside of ImageCarousel
function useFavorite(carId, user) {
  const [isFavorite, setIsFavorite] = useState(false);
  useEffect(() => {
    if (!user || !carId) return;
    fetch(`/api/saved-cars`)
      .then((res) => res.json())
      .then((data) => {
        setIsFavorite(data.cars?.some((c) => c.id === carId));
      });
  }, [carId, user]);
  return [isFavorite, setIsFavorite];
}

export default function CarDetailsPage() {
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const { id } = useParams();
  const router = useRouter();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const { user } = useUser();
  const [isFavorite, setIsFavorite] = useFavorite(id, user);
  const [isBooked, setIsBooked] = useState(false);

  // Helper for login redirect
  const handleLoginRedirect = () => {
    window.location.href = "/sign-in";
  };

  // Share handler
  const handleShare = () => {
    if (navigator.share && car) {
      navigator.share({
        title: `${car.make} ${car.model}`,
        text: `Check out this car on Rentify!`,
        url: window.location.href,
      });
    } else if (car) {
      navigator.clipboard.writeText(window.location.href);
      toast("Link copied to clipboard");
    }
  };

  useEffect(() => {
    async function fetchCar() {
      setLoading(true);
      try {
        const res = await fetch(`/api/cars/${id}`);
        const data = await res.json();
        setCar(data.car || null);
      } catch {
        setCar(null);
      } finally {
        setLoading(false);
      }
    }
    fetchCar();
  }, [id]);

  // Date selection state
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Nigerian booking form state
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: user?.primaryEmailAddress?.emailAddress || "",
    state: "",
    city: "",
    address: "",
    idNumber: "",
    deliveryPreference: "PICKUP",
  });
  const [formTouched, setFormTouched] = useState(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFormTouched(true);
  };

  // All fields must be filled with reasonable length limits
  const isFormValid =
    form.fullName.trim() &&
    form.phone.trim() &&
    form.email.trim() &&
    form.state.trim() &&
    form.city.trim() &&
    form.idNumber.trim() &&
    form.fullName.trim().length >= 2 &&
    form.phone.trim().length >= 10 &&
    form.email.includes("@") &&
    form.state.trim().length >= 2 &&
    form.city.trim().length >= 2 &&
    form.idNumber.trim().length >= 8 &&
    // Address is only required if delivery is selected
    (form.deliveryPreference === "PICKUP" ||
      (form.deliveryPreference === "DELIVERY" &&
        form.address.trim() &&
        form.address.trim().length >= 5));

  useEffect(() => {
    async function checkBooking() {
      if (!user || !car) return;
      try {
        const res = await fetch(
          `/api/bookings?carId=${car.id}&userId=${user.id}`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.booked) setIsBooked(true);
        }
      } catch {}
    }
    checkBooking();
  }, [user, car]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Skeleton className="h-80 w-full rounded" />
              <div className="flex flex-col gap-4">
                <Skeleton className="h-10 w-1/2 mb-2" />
                {[...Array(7)].map((_, i) => (
                  <Skeleton key={i} className="h-5 w-1/3 mb-2" />
                ))}
                <Skeleton className="h-12 w-48 mt-6" />
              </div>
            </div>
          </div>
        </main>
        <footer className="border-t py-6 md:py-8 bg-neutral-50 dark:bg-neutral-950 dark:border-neutral-800">
          <div className="container px-4 md:px-6">
            <div className="mt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
              © 2025 Rentify. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }
  if (!car) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <div className="p-8 text-red-600">Car not found.</div>
        </main>
        <footer className="border-t py-6 md:py-8 bg-neutral-50 dark:bg-neutral-950 dark:border-neutral-800">
          <div className="container px-4 md:px-6">
            <div className="mt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
              © 2025 Rentify. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // --- Modern Car Details Layout ---
  return (
    <>
      <Script
        src="https://js.paystack.co/v1/inline.js"
        strategy="afterInteractive"
      />
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <main className="relative">
          {/* Hero Section with Glass Morphism */}
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-neutral-50 to-neutral-100 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Left: Gallery & Info */}
                <div className="lg:col-span-8 space-y-8">
                  {/* Image Gallery with Modern Design */}
                  <div className="relative group">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-neutral-900 ring-1 ring-neutral-200 dark:ring-neutral-800">
                      <ImageCarousel images={car.images || []} />

                      {/* Floating Action Buttons */}
                      <div className="absolute top-6 right-6 flex flex-col gap-3 z-20">
                        {user && (
                          <button
                            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                            className={`group/btn relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-white/20 dark:border-neutral-700/50 ${isFavorite ? "text-pink-500" : "text-neutral-400"}`}
                            disabled={favoriteLoading}
                            onClick={async () => {
                              setFavoriteLoading(true);
                              try {
                                const method = isFavorite ? "DELETE" : "POST";
                                await fetch(`/api/cars/${id}/favorite`, { method });
                                setIsFavorite(!isFavorite);
                                toast(
                                  isFavorite
                                    ? "Removed from favorites"
                                    : "Added to favorites"
                                );
                              } finally {
                                setFavoriteLoading(false);
                              }
                            }}
                          >
                            <Heart fill={isFavorite ? "#ec4899" : "none"} size={24} />
                            <div className="absolute inset-0 rounded-full bg-pink-500/10 scale-0 group-hover/btn:scale-100 transition-transform duration-300"></div>
                          </button>
                        )}

                        <button
                          aria-label="Share this car"
                          onClick={handleShare}
                          className="group/btn relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-white/20 dark:border-neutral-700/50"
                        >
                          <Share2 className="h-6 w-6 text-neutral-600 dark:text-neutral-300 group-hover/btn:text-blue-500 group-hover/btn:scale-110 transition-all duration-300" />
                          <div className="absolute inset-0 rounded-full bg-blue-500/10 scale-0 group-hover/btn:scale-100 transition-transform duration-300"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* Title, Price, Badges - Modern Card Design */}
                  <div className="bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl rounded-2xl p-8 border border-white/20 dark:border-neutral-700/50 shadow-xl">
                    <div className="space-y-6">
                      {/* Title and Badges */}
                      <div className="space-y-4">
                        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent leading-tight">
                          {car.make} {car.model}
                        </h1>

                        <div className="flex flex-wrap gap-3">
                          {car.featured && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 border-0 px-4 py-2 text-sm font-semibold shadow-lg">
                              ⭐ Featured
                            </Badge>
                          )}
                          {car.verified && (
                            <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-green-900 border-0 px-4 py-2 text-sm font-semibold shadow-lg">
                              ✓ Verified
                            </Badge>
                          )}
                          <Badge className="bg-gradient-to-r from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 text-neutral-800 dark:text-neutral-200 border-0 px-4 py-2 text-sm font-semibold shadow-lg">
                            {car.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Price with Modern Styling */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl blur-xl"></div>
                        <div className="relative bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 rounded-xl p-6 border border-blue-200/50 dark:border-blue-800/50">
                          <div className="flex items-baseline gap-2">
                            <span className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                              ₦{Number(car.price).toLocaleString()}
                            </span>
                            <span className="text-lg font-medium text-neutral-600 dark:text-neutral-400">
                              / day
                            </span>
                          </div>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                            Competitive pricing with premium service
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Feature Bar - Modern Grid Design */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                      { icon: "📅", label: "Year", value: car.year },
                      { icon: "🚗", label: "Body Type", value: car.bodyType },
                      { icon: "⛽", label: "Fuel", value: car.fuelType },
                      { icon: "⚙️", label: "Transmission", value: car.transmission },
                      { icon: "👥", label: "Seats", value: `${car.seats} seats` },
                      { icon: "🎨", label: "Color", value: car.color },
                      { icon: "📏", label: "Mileage", value: `${car.mileage?.toLocaleString()} km` },
                      { icon: "✅", label: "Status", value: car.status }
                    ].map((feature, index) => (
                      <div
                        key={index}
                        className="group bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-neutral-700/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                            {feature.icon}
                          </span>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                              {feature.label}
                            </p>
                            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                              {feature.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Description - Modern Card */}
                  <div className="bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl rounded-2xl p-8 border border-white/20 dark:border-neutral-700/50 shadow-xl">
                    <h2 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">
                      About This Car
                    </h2>
                    <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed">
                      {car.description}
                    </p>
                  </div>

                  {/* Specifications - Modern Accordion Style */}
                  <div className="bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-neutral-700/50 shadow-xl overflow-hidden">
                    <div className="p-8 border-b border-neutral-200/50 dark:border-neutral-700/50">
                      <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                        Detailed Specifications
                      </h2>
                    </div>

                    <div className="p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          { label: "Make", value: car.make, icon: "🏭" },
                          { label: "Model", value: car.model, icon: "🚗" },
                          { label: "Year", value: car.year, icon: "📅" },
                          { label: "Body Type", value: car.bodyType, icon: "🚙" },
                          { label: "Fuel Type", value: car.fuelType, icon: "⛽" },
                          { label: "Transmission", value: car.transmission, icon: "⚙️" },
                          { label: "Seats", value: car.seats, icon: "👥" },
                          { label: "Color", value: car.color, icon: "🎨" },
                          { label: "Mileage", value: `${car.mileage?.toLocaleString()} km`, icon: "📏" },
                          { label: "Status", value: car.status, icon: "✅" }
                        ].map((spec, index) => (
                          <div
                            key={index}
                            className="group flex items-center gap-4 p-4 rounded-xl bg-neutral-50/50 dark:bg-neutral-800/50 hover:bg-neutral-100/50 dark:hover:bg-neutral-700/50 transition-all duration-300"
                          >
                            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                              {spec.icon}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                                {spec.label}
                              </p>
                              <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                                {spec.value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Right: Booking & Dealership */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="sticky top-8">
                    {/* Booking Card - Glass Morphism */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
                      <div className="relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl rounded-3xl border border-white/20 dark:border-neutral-700/50 shadow-2xl overflow-hidden">
                        {/* Header with gradient */}
                        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 border-b border-white/20 dark:border-neutral-700/50">
                          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Book this car
                          </h2>
                          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                            Reserve your perfect ride today
                          </p>
                        </div>

                        <div className="p-8 space-y-6">
                          {error && <div className="text-red-600 mb-2">{error}</div>}
                          <div className="mb-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                Start Date
                              </label>
                              <input
                                type="date"
                                value={startDate}
                                min={new Date().toISOString().split("T")[0]}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                End Date
                              </label>
                              <input
                                type="date"
                                value={endDate}
                                min={startDate || new Date().toISOString().split("T")[0]}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                              />
                            </div>
                          </div>
                          {/* Nigerian Booking Form */}
                          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                Full Name
                              </label>
                              <input
                                type="text"
                                name="fullName"
                                value={form.fullName}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. Chinedu Okafor"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                Phone Number
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. 08012345678"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                Email
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. chinedu@email.com"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                Pickup/Delivery Preference
                              </label>
                              <select
                                name="deliveryPreference"
                                value={form.deliveryPreference}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                required
                              >
                                <option value="PICKUP">Pickup from location</option>
                                <option value="DELIVERY">Delivery to my address</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                State
                              </label>
                              <input
                                type="text"
                                name="state"
                                value={form.state}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. Lagos"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">
                                City
                              </label>
                              <input
                                type="text"
                                name="city"
                                value={form.city}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. Ikeja"
                                required
                              />
                            </div>
                            {form.deliveryPreference === "DELIVERY" && (
                              <div>
                                <label className="block text-sm font-medium mb-1">
                                  Delivery Address
                                </label>
                                <input
                                  type="text"
                                  name="address"
                                  value={form.address}
                                  onChange={handleFormChange}
                                  className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                  placeholder="e.g. 12 Allen Avenue"
                                  required
                                />
                              </div>
                            )}
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium mb-1">
                                National ID or Driver’s License Number
                              </label>
                              <input
                                type="text"
                                name="idNumber"
                                value={form.idNumber}
                                onChange={handleFormChange}
                                className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded px-3 py-2 w-full"
                                placeholder="e.g. A1234567890"
                                required
                              />
                            </div>
                          </form>
                          {user ? (
                            isBooked ? (
                              <button
                                className="w-full bg-green-500 text-white px-8 py-3 rounded-xl shadow-lg font-bold text-lg tracking-wide border-0 cursor-not-allowed opacity-80"
                                disabled
                              >
                                Booked
                              </button>
                            ) : null
                          ) : (
                            <button
                              className="w-full bg-primary text-white px-8 py-3 rounded-xl shadow-lg font-bold text-lg tracking-wide border-0 opacity-80 hover:opacity-90"
                              onClick={handleLoginRedirect}
                            >
                              Login to rent this car
                            </button>
                          )}
                          {/* Rent Now button for logged in and not booked users, only if form is valid */}
                          {!isBooked && user && startDate && endDate && isFormValid && (
                            <div className="mt-4">
                              <button
                                className="rentify-gradient text-white px-8 py-3 rounded-xl shadow-lg font-bold text-lg tracking-wide border-0 hover:opacity-90 transition-all w-full flex items-center justify-center"
                                onClick={async () => {
                                  setCheckoutLoading(true);
                                  // Calculate amount
                                  const days = Math.max(
                                    1,
                                    Math.ceil(
                                      (new Date(endDate) - new Date(startDate)) /
                                        (1000 * 60 * 60 * 24)
                                    ) + 1
                                  );
                                  const amount = car.price * days * 100;
                                  // Send to Stripe session
                                  try {
                                    const payload = {
                                      carId: car.id,
                                      amount: amount,
                                      successUrl: `${window.location.origin}/payment/success`,
                                      cancelUrl: `${window.location.origin}/payment/cancel`,
                                      startDate: startDate,
                                      endDate: endDate,
                                      ...form,
                                    };
                                    const res = await fetch(
                                      "/api/create-stripe-session",
                                      {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify(payload),
                                      }
                                    );
                                    if (res.ok) {
                                      const data = await res.json();
                                      if (data && data.url) {
                                        window.location.href = data.url;
                                      } else {
                                        toast("Payment error", {
                                          description:
                                            "Could not start Stripe payment session.",
                                        });
                                      }
                                    } else {
                                      const errData = await res
                                        .json()
                                        .catch(() => ({}));
                                      toast("Payment error", {
                                        description: errData.error || "Unknown error",
                                      });
                                    }
                                  } catch (err) {
                                    toast("Payment error", {
                                      description: err.message,
                                    });
                                  } finally {
                                    setCheckoutLoading(false);
                                  }
                                }}
                                disabled={checkoutLoading}
                              >
                                {checkoutLoading ? (
                                  <span className="flex items-center gap-2">
                                    <svg
                                      className="animate-spin h-5 w-5 text-white"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                    >
                                      <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                      ></circle>
                                      <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                      ></path>
                                    </svg>
                                    Processing...
                                  </span>
                                ) : (
                                  "Rent Now"
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Analytics & Engagement - Modern Card */}
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 rounded-2xl p-6 border border-green-200/50 dark:border-green-800/50">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl">📊</span>
                            <h3 className="font-bold text-lg text-green-900 dark:text-green-100">
                              Booking Stats
                            </h3>
                          </div>
                          <div className="space-y-2">
                            <div className="text-3xl font-bold text-green-700 dark:text-green-300">
                              {car.bookingsCount || 0} bookings
                            </div>
                            <p className="text-sm text-green-600 dark:text-green-400">
                              {car.bookingsCount > 5
                                ? "🔥 Popular choice!"
                                : "✨ Be the first to book this car."}
                            </p>
                          </div>
                        </div>

                        {/* Dealership Info - Modern Card */}
                        <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-800/50 dark:to-neutral-900/50 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl">🏢</span>
                            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
                              Dealership Information
                            </h3>
                          </div>
                          <div className="space-y-3 text-neutral-700 dark:text-neutral-300">
                            <div className="flex items-center gap-2">
                              <span className="text-blue-500">🏪</span>
                              <span className="font-medium">Rentify Motors</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-red-500">📍</span>
                              <span>123 Main Street, Abuja, Nigeria</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-green-500">📞</span>
                              <span>+234 800 000 0000</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-500">✉️</span>
                              <span>info@rentify.ng</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        {/* Modern Footer */}
        <footer className="relative bg-gradient-to-r from-neutral-100 via-neutral-50 to-neutral-100 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 border-t border-neutral-200/50 dark:border-neutral-800/50">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                © 2025 Rentify. All rights reserved.
              </p>
              <p className="text-neutral-500 dark:text-neutral-500 text-sm mt-2">
                Your trusted car rental partner
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
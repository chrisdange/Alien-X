"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Car, MapPin, Clock, AlertCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MyBookingsPage() {
  const { user, isLoaded } = useUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBookings() {
      if (!user) return;

      try {
        const response = await fetch("/api/user/bookings");
        if (response.ok) {
          const data = await response.json();
          setBookings(data.bookings);
        } else {
          const errorData = await response.json();
          setError(errorData.error || "Failed to fetch bookings");
        }
      } catch (err) {
        setError("Network error: " + err.message);
      } finally {
        setLoading(false);
      }
    }

    if (isLoaded) {
      fetchBookings();
    }
  }, [user, isLoaded]);

  const getStatusColor = (status) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "CANCELLED":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  const getDeliveryStatusColor = (status) => {
    switch (status) {
      case "DELIVERED":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      case "OUT_FOR_DELIVERY":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "CANCELLED":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Skeleton className="h-10 w-64 mb-2" />
            <Skeleton className="h-6 w-96" />
          </div>
          <div className="grid gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Skeleton className="h-24 w-32 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-48" />
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800 flex items-center justify-center">
        <Card className="shadow-xl max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Login Required</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Please log in to view your booking history.
            </p>
            <Link
              href="/sign-in"
              className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              Sign In
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800 flex items-center justify-center">
        <Card className="shadow-xl max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-red-700 dark:text-red-300">
              Error Loading Bookings
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Try Again
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg">
            View your car rental history and current bookings. Recent bookings
            appear first with a green badge.
          </p>
        </div>

        {/* Quick Stats */}
        {bookings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {bookings.length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Total Bookings
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {bookings.filter((b) => b.status === "CONFIRMED").length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Confirmed
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {bookings.filter((b) => b.status === "PENDING").length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Pending
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {bookings.reduce((sum, b) => sum + b.totalDays, 0)}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Total Days
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <Card className="shadow-xl">
            <CardContent className="p-12 text-center">
              <Car className="h-16 w-16 text-neutral-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No Bookings Yet</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                You haven't made any car bookings yet. Start exploring our
                amazing fleet!
              </p>
              <Link
                href="/cars"
                className="inline-block px-8 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition"
              >
                Browse Cars
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => {
              // Check if booking is recent (within 24 hours)
              const now = new Date();
              const createdAt = new Date(booking.createdAt);
              const hoursDiff = (now - createdAt) / (1000 * 60 * 60);
              const isRecentlyBooked = hoursDiff <= 24;

              return (
                <Card
                  key={booking.id}
                  className={`shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl hover:shadow-2xl transition-all ${
                    isRecentlyBooked
                      ? "ring-2 ring-green-300 dark:ring-green-600 shadow-lg shadow-green-100 dark:shadow-green-900/20"
                      : "ring-1 ring-primary/10"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Car Image */}
                      <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                        {booking.car.images && booking.car.images.length > 0 ? (
                          <Image
                            src={booking.car.images[0]}
                            alt={`${booking.car.make} ${booking.car.model}`}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <Car className="h-12 w-12 text-neutral-400" />
                          </div>
                        )}
                      </div>

                      {/* Booking Details */}
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-1">
                              {booking.car.year} {booking.car.make}{" "}
                              {booking.car.model}
                            </h3>
                            <p className="text-neutral-600 dark:text-neutral-400">
                              {booking.car.color} • ₦
                              {Number(booking.car.price).toLocaleString()}/day
                            </p>
                            {/* Recently Booked Badge */}
                            {isRecentlyBooked && (
                              <div className="mt-2">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700">
                                  🆕 Recently Booked
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2 mt-2 md:mt-0">
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                            <Badge
                              className={getDeliveryStatusColor(
                                booking.deliveryStatus
                              )}
                            >
                              {booking.deliveryStatus.replace("_", " ")}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-blue-500" />
                            <span>
                              {formatDate(booking.startDate)} -{" "}
                              {formatDate(booking.endDate)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-green-500" />
                            <span>
                              {booking.totalDays} day
                              {booking.totalDays > 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {booking.deliveryPreference === "DELIVERY" ? (
                              <>
                                <span className="text-blue-500">🚚</span>
                                <span>Delivery requested</span>
                              </>
                            ) : (
                              <>
                                <span className="text-green-500">📍</span>
                                <span>Pickup from location</span>
                              </>
                            )}
                          </div>
                          {booking.deliveryAddress &&
                            booking.deliveryPreference === "DELIVERY" && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-red-500" />
                                <span className="truncate">
                                  {booking.deliveryAddress}
                                </span>
                              </div>
                            )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                              Booked on {formatDate(booking.createdAt)}
                            </p>
                            <div className="flex gap-2">
                              <Link
                                href={`/cars/${booking.car.id}`}
                                className="px-4 py-2 text-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 transition"
                              >
                                View Car
                              </Link>
                              {booking.status === "PENDING" && (
                                <span className="px-4 py-2 text-sm text-yellow-700 dark:text-yellow-300">
                                  Awaiting confirmation
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

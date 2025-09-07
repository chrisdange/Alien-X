"use client";

import { useUser, useClerk } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Calendar,
  Car,
  Heart,
  MapPin,
  Phone,
  CreditCard,
  LogOut,
  User,
} from "lucide-react";
import Link from "next/link";
import { ProfileSkeleton } from "@/components/SkeletonLoader";

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [savedCars, setSavedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBookings: 0,
    savedCarsCount: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    if (isLoaded && user) {
      fetchUserData();
    }
  }, [isLoaded, user]);

  const fetchUserData = async () => {
    try {
      setLoading(true);

      // Fetch bookings
      const bookingsRes = await fetch("/api/user/bookings");
      if (bookingsRes.ok) {
        const bookingsData = await bookingsRes.json();
        setBookings(bookingsData.bookings || []);

        // Calculate stats
        const totalSpent =
          bookingsData.bookings?.reduce((sum, booking) => {
            const price = parseFloat(booking.car?.price || 0);
            return sum + (isNaN(price) ? 0 : price);
          }, 0) || 0;

        setStats((prev) => ({
          ...prev,
          totalBookings: bookingsData.bookings?.length || 0,
          totalSpent,
        }));
      }

      // Fetch saved cars
      const savedRes = await fetch("/api/saved-cars");
      if (savedRes.ok) {
        const savedData = await savedRes.json();
        setSavedCars(savedData.cars || []);
        setStats((prev) => ({
          ...prev,
          savedCarsCount: savedData.cars?.length || 0,
        }));
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-blue-50/30 to-purple-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
        <div className="container mx-auto px-4 py-8">
          <ProfileSkeleton />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">
              Please sign in to view your profile
            </p>
            <Button asChild>
              <Link href="/sign-in">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Format currency properly
  const formatCurrency = (amount) => {
    // Ensure amount is a valid number
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount < 0) {
      return "₦0";
    }

    if (numAmount >= 1000000) {
      return `₦${(numAmount / 1000000).toFixed(1)}M`;
    } else if (numAmount >= 1000) {
      return `₦${(numAmount / 1000).toFixed(0)}K`;
    }
    return `₦${Math.round(numAmount).toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">
            My Profile
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Manage your account and view your rental activity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm">
              <CardContent className="p-8">
                {/* Avatar and Basic Info */}
                <div className="flex flex-col items-center text-center mb-8">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                      <img
                        src={user.imageUrl || "/default-avatar.png"}
                        alt={user.fullName || "User"}
                        className="w-full h-full rounded-full object-cover bg-white dark:bg-neutral-800"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-neutral-900 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                    {user.fullName || "User"}
                  </h3>
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border-0"
                  >
                    Member since{" "}
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </Badge>
                </div>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                      <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                        Email
                      </p>
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                        {user.primaryEmailAddress?.emailAddress}
                      </p>
                    </div>
                  </div>
                  {user.primaryPhoneNumber && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                        <Phone className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                          Phone
                        </p>
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {user.primaryPhoneNumber.phoneNumber}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start h-12 border-2 hover:bg-blue-50 hover:border-blue-200 dark:hover:bg-blue-950 dark:hover:border-blue-800"
                    asChild
                  >
                    <Link href="/my-bookings">
                      <Calendar className="h-5 w-5 mr-3 text-blue-600" />
                      <span className="font-medium">View All Bookings</span>
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-12 border-2 hover:bg-red-50 hover:border-red-200 dark:hover:bg-red-950 dark:hover:border-red-800"
                    asChild
                  >
                    <Link href="/saved-cars">
                      <Heart className="h-5 w-5 mr-3 text-red-600" />
                      <span className="font-medium">Saved Cars</span>
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-12 border-2 hover:bg-neutral-50 hover:border-neutral-300 dark:hover:bg-neutral-800 dark:hover:border-neutral-600"
                    onClick={() => router.push("/user-profile")}
                  >
                    <User className="h-5 w-5 mr-3 text-neutral-600" />
                    <span className="font-medium">Manage Account</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-12 border-2 hover:bg-red-50 hover:border-red-200 dark:hover:bg-red-950 dark:hover:border-red-800 text-red-600 dark:text-red-400"
                    onClick={() => signOut(() => router.push("/"))}
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    <span className="font-medium">Sign Out</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-neutral-900 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2">
                        Total Bookings
                      </p>
                      <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                        {stats.totalBookings}
                      </p>
                    </div>
                    <div className="h-14 w-14 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                      <Calendar className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white dark:bg-neutral-900 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2">
                        Saved Cars
                      </p>
                      <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                        {stats.savedCarsCount}
                      </p>
                    </div>
                    <div className="h-14 w-14 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
                      <Heart className="h-7 w-7 text-red-600 dark:text-red-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white dark:bg-neutral-900 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2">
                        Total Spent
                      </p>
                      <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                        {formatCurrency(stats.totalSpent)}
                      </p>
                    </div>
                    <div className="h-14 w-14 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                      <CreditCard className="h-7 w-7 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Bookings */}
            <Card className="border-0 shadow-lg bg-white dark:bg-neutral-900">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    Recent Bookings
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-2 hover:bg-blue-50 hover:border-blue-200 dark:hover:bg-blue-950 dark:hover:border-blue-800"
                    asChild
                  >
                    <Link href="/my-bookings">
                      <span className="font-medium">View All</span>
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {bookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Car className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                      No bookings yet
                    </p>
                    <Button asChild>
                      <Link href="/cars">Browse Cars</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.slice(0, 3).map((booking) => {
                      // Check if booking is recent (within 24 hours)
                      const now = new Date();
                      const createdAt = new Date(booking.createdAt);
                      const hoursDiff = (now - createdAt) / (1000 * 60 * 60);
                      const isRecentlyBooked = hoursDiff <= 24;

                      return (
                        <div
                          key={booking.id}
                          className={`flex items-center gap-4 p-5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-all duration-200 ${
                            isRecentlyBooked
                              ? "bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-600"
                              : "bg-neutral-50 dark:bg-neutral-800/30 border border-neutral-200/50 dark:border-neutral-700/50"
                          }`}
                        >
                          <div className="relative">
                            <img
                              src={
                                booking.car?.images?.[0] ||
                                "/placeholder-car.jpg"
                              }
                              alt={`${booking.car?.make} ${booking.car?.model}`}
                              className="w-20 h-20 rounded-xl object-cover shadow-md"
                            />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                              <Car className="h-3 w-3 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-lg text-neutral-900 dark:text-neutral-100 mb-1">
                              {booking.car?.make} {booking.car?.model}{" "}
                              {booking.car?.year}
                            </h4>
                            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {new Date(booking.startDate).toLocaleDateString(
                                  "en-US",
                                  { month: "short", day: "numeric" }
                                )}{" "}
                                -{" "}
                                {new Date(booking.endDate).toLocaleDateString(
                                  "en-US",
                                  { month: "short", day: "numeric" }
                                )}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3 w-3 text-neutral-500" />
                              <span className="text-xs text-neutral-500 truncate">
                                {booking.deliveryAddress ||
                                  "Pickup from location"}
                              </span>
                            </div>
                            {/* Recently Booked Badge */}
                            {isRecentlyBooked && (
                              <div className="mt-2">
                                <span className="inline-block px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700">
                                  🆕 Recently Booked
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg text-neutral-900 dark:text-neutral-100 mb-2">
                              {formatCurrency(booking.car?.price || 0)}
                            </p>
                            <Badge
                              variant={
                                booking.status === "CONFIRMED"
                                  ? "default"
                                  : "secondary"
                              }
                              className="font-medium text-xs"
                            >
                              {booking.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

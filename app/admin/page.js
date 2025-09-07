"use client";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import AdminStockOverview from "@/components/admin-stock-overview";
import EnhancedStatsCard from "@/components/enhanced-stats-card";
import EnhancedRecentActivity from "@/components/enhanced-recent-activity";
import EnhancedAnalyticsSection from "@/components/enhanced-analytics-section";
import DashboardCustomization from "@/components/dashboard-customization";
import RealTimeUpdates from "@/components/real-time-updates";
import EnhancedQuickActions from "@/components/enhanced-quick-actions";
import {
  LazyLoadWrapper,
  useDataCache,
  usePagination,
  ProgressiveLoader,
  useMemoryMonitor,
} from "@/components/performance-optimized-wrapper";

const AdminAnalyticsChart = dynamic(
  () => import("@/components/admin-analytics-chart"),
  { ssr: false }
);

export default function AdminPage() {
  const { user, isLoaded } = useUser();
  const [dbRole, setDbRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: null,
    cars: null,
    bookings: null,
    featured: null,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [statsLoading, setStatsLoading] = useState(true);
  const [dashboardPreset, setDashboardPreset] = useState("overview");

  // Performance monitoring
  const memoryInfo = useMemoryMonitor();
  const [trends, setTrends] = useState({
    users: { trend: "up", value: 12 },
    cars: { trend: "up", value: 8 },
    bookings: { trend: "up", value: 24 },
    featured: { trend: "down", value: 5 },
  });
  const [sparklineData, setSparklineData] = useState({
    users: [
      { value: 45 },
      { value: 52 },
      { value: 48 },
      { value: 61 },
      { value: 55 },
      { value: 67 },
      { value: 73 },
    ],
    cars: [
      { value: 12 },
      { value: 14 },
      { value: 13 },
      { value: 16 },
      { value: 15 },
      { value: 16 },
      { value: 16 },
    ],
    bookings: [
      { value: 89 },
      { value: 95 },
      { value: 102 },
      { value: 118 },
      { value: 125 },
      { value: 142 },
      { value: 149 },
    ],
    featured: [
      { value: 12 },
      { value: 11 },
      { value: 10 },
      { value: 9 },
      { value: 8 },
      { value: 9 },
      { value: 9 },
    ],
  });

  // Function to group consecutive bookings by user and car (same as in bookings page)
  const groupBookings = (bookings) => {
    if (!bookings || bookings.length === 0) return [];

    // Sort bookings by user, car, and date
    const sorted = [...bookings].sort((a, b) => {
      if (a.userId !== b.userId) return a.userId.localeCompare(b.userId);
      if (a.carId !== b.carId) return a.carId.localeCompare(b.carId);
      return new Date(a.bookingDate) - new Date(b.bookingDate);
    });

    const grouped = [];
    let currentGroup = null;

    for (const booking of sorted) {
      if (
        !currentGroup ||
        currentGroup.userId !== booking.userId ||
        currentGroup.carId !== booking.carId
      ) {
        // Start a new group
        if (currentGroup) {
          grouped.push(currentGroup);
        }
        currentGroup = {
          id: booking.id,
          userId: booking.userId,
          carId: booking.carId,
          user: booking.user,
          car: booking.car,
          status: booking.status,
          deliveryPreference: booking.deliveryPreference,
          deliveryAddress: booking.deliveryAddress,
          deliveryStatus: booking.deliveryStatus,
          bookingDates: [
            {
              date: booking.bookingDate,
              startTime: booking.startTime,
              endTime: booking.endTime,
            },
          ],
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt,
        };
      } else {
        // Add to existing group
        currentGroup.bookingDates.push({
          date: booking.bookingDate,
          startTime: booking.startTime,
          endTime: booking.endTime,
        });
        // Update the group's updated time to the latest
        if (new Date(booking.updatedAt) > new Date(currentGroup.updatedAt)) {
          currentGroup.updatedAt = booking.updatedAt;
        }
      }
    }

    // Don't forget the last group
    if (currentGroup) {
      grouped.push(currentGroup);
    }

    return grouped;
  };
  const router = useRouter();

  useEffect(() => {
    async function fetchDbRole() {
      if (!isLoaded || !user) return;
      try {
        const res = await fetch("/api/ensure-user-in-db");
        if (!res.ok) throw new Error("Failed to fetch user from DB");
        const dbUser = await res.json();
        setDbRole(dbUser.role);
      } catch (e) {
        setDbRole(null);
      } finally {
        setLoading(false);
      }
    }
    fetchDbRole();
  }, [isLoaded, user]);

  useEffect(() => {
    // Check if we're in admin mode (presentation mode)
    const isAdminMode =
      typeof window !== "undefined" && window.location.port === "3005";

    if (!loading && (dbRole === "ADMIN" || isAdminMode)) {
      setStatsLoading(true);
      Promise.all([
        fetch("/api/admin/users").then((r) =>
          r.ok ? r.json() : { users: [] }
        ),
        fetch("/api/admin/cars").then((r) => (r.ok ? r.json() : { cars: [] })),
        fetch("/api/admin/bookings").then((r) =>
          r.ok ? r.json() : { bookings: [] }
        ),
      ])
        .then(([users, cars, bookings]) => {
          const rawBookings = bookings?.bookings || [];
          const groupedBookings = groupBookings(rawBookings);

          setStats({
            users: users?.users?.length ?? 0,
            cars: cars?.cars?.length ?? 0,
            bookings: rawBookings.length ?? 0,
            featured: cars?.cars?.filter((c) => c.featured)?.length ?? 0,
          });
          setRecentActivity([
            // Use grouped bookings to avoid duplicate entries
            ...(groupedBookings.slice(0, 4).map((b) => {
              const userDisplay =
                b.user?.name || b.userName || b.user?.email || "A user";
              const carDisplay =
                b.car?.make && b.car?.model
                  ? `${b.car.make} ${b.car.model}`
                  : b.carName || "car";
              // Show count if multiple booking dates
              const dateCount =
                b.bookingDates?.length > 1
                  ? ` (${b.bookingDates.length} dates)`
                  : "";
              return `${userDisplay} booked a ${carDisplay}${dateCount}`;
            }) ?? []),
            ...(users?.users
              ?.slice(-2)
              .map((u) => `${u.name || u.email || "A user"} signed up`) ?? []),
          ]);
          // Use grouped bookings for the recent bookings table
          setRecentBookings(groupedBookings.slice(0, 3) ?? []);
        })
        .finally(() => setStatsLoading(false));
    }
  }, [loading, dbRole]);

  useEffect(() => {
    // Check if we're in admin mode (presentation mode)
    const isAdminMode =
      typeof window !== "undefined" && window.location.port === "3005";

    if (!loading && dbRole !== "ADMIN" && !isAdminMode) {
      router.replace("/");
    }
  }, [loading, dbRole, router]);

  if (!isLoaded || loading) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Skeleton className="h-10 w-64 mb-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-8 w-16 mb-2 mx-auto" />
              <Skeleton className="h-4 w-24 mx-auto" />
            </Card>
          ))}
        </div>
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-32 w-full mb-4" />
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-32 w-full mb-4" />
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }
  // Check if we're in admin mode (presentation mode)
  const isAdminMode =
    typeof window !== "undefined" && window.location.port === "3005";

  if (dbRole !== "ADMIN" && !isAdminMode) return null;

  const adminName = user?.firstName || user?.fullName || user?.email || "Admin";

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100/60 via-orange-100/40 to-white py-8 md:py-16 overflow-hidden">
      {/* Decorative blurred car image background */}
      <img
        src="/cars/1751333461530_2.webp"
        alt="Car background"
        className="pointer-events-none select-none absolute opacity-10 blur-2xl scale-150 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ zIndex: 0 }}
      />
      <div className="w-full max-w-7xl z-10 mx-auto px-2 md:px-8">
        <div className="mb-2 text-lg text-neutral-700 font-medium">
          <div className="mb-6 flex items-center justify-center">
            <span className="inline-block rounded-full bg-gradient-to-r from-blue-200/60 via-orange-200/60 to-white px-5 py-2 text-base md:text-lg font-semibold text-blue-900 shadow-sm border border-blue-200/40">
              Welcome, {adminName}!
            </span>
          </div>
        </div>

        {/* Dashboard Customization */}
        <DashboardCustomization
          currentPreset={dashboardPreset}
          onPresetChange={setDashboardPreset}
        />

        {/* Real-time Updates */}
        <div className="mb-6 bg-white/80 backdrop-blur-xl rounded-2xl border border-neutral-200/50 shadow-lg p-4">
          <RealTimeUpdates
            onDataRefresh={() => {
              // Refresh all data
              setStatsLoading(true);
              fetchStats();
            }}
          />
        </div>
        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <EnhancedStatsCard
            title="Total Users"
            value={stats.users}
            type="users"
            loading={statsLoading}
            trend={trends.users.trend}
            trendValue={trends.users.value}
            sparklineData={sparklineData.users}
            onClick={() => router.push("/admin/users")}
          />
          <EnhancedStatsCard
            title="Total Cars"
            value={stats.cars}
            type="cars"
            loading={statsLoading}
            trend={trends.cars.trend}
            trendValue={trends.cars.value}
            sparklineData={sparklineData.cars}
            onClick={() => router.push("/admin/cars")}
          />
          <EnhancedStatsCard
            title="Total Bookings"
            value={stats.bookings}
            type="bookings"
            loading={statsLoading}
            trend={trends.bookings.trend}
            trendValue={trends.bookings.value}
            sparklineData={sparklineData.bookings}
            onClick={() => router.push("/admin/bookings")}
          />
          <EnhancedStatsCard
            title="Featured Cars"
            value={stats.featured}
            type="featured"
            loading={statsLoading}
            trend={trends.featured.trend}
            trendValue={trends.featured.value}
            sparklineData={sparklineData.featured}
            onClick={() => router.push("/admin/cars?filter=featured")}
          />
        </div>

        {/* 2. Enhanced Recent Activity */}
        <LazyLoadWrapper className="mb-10">
          <EnhancedRecentActivity
            activities={recentActivity.map((item, index) => ({
              id: index,
              description: item,
              type: item.includes("booked")
                ? "booking"
                : item.includes("signed up")
                  ? "user"
                  : "activity",
              status: item.includes("booked") ? "confirmed" : "active",
              createdAt: new Date(
                Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
              ), // Random date within last week
              date: new Date(
                Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
              ),
            }))}
            loading={statsLoading}
          />
        </LazyLoadWrapper>

        {/* 3. Enhanced Quick Actions */}
        <div className="mb-10">
          <EnhancedQuickActions />
        </div>

        {/* 4. Enhanced Analytics & Stock - Expanded Layout */}
        <LazyLoadWrapper>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Stock Overview */}
            <div className="lg:col-span-1">
              <AdminStockOverview />
            </div>

            {/* Enhanced Analytics - Expanded to use more space */}
            <div className="lg:col-span-4">
              <EnhancedAnalyticsSection />
            </div>
          </div>
        </LazyLoadWrapper>
      </div>

      {/* Development Memory Monitor */}
      {process.env.NODE_ENV === "development" && memoryInfo && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-2 rounded font-mono z-50">
          <div>
            Memory: {memoryInfo.used}MB / {memoryInfo.total}MB
          </div>
          <div>Limit: {memoryInfo.limit}MB</div>
        </div>
      )}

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
      `}</style>
    </div>
  );
}

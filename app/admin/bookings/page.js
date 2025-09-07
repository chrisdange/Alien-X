"use client";
import { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Check, X, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

function StatusBadge({ status }) {
  const color =
    status === "CONFIRMED"
      ? "bg-green-100 text-green-700 border-green-300"
      : status === "CANCELLED"
        ? "bg-red-100 text-red-700 border-red-300"
        : status === "PENDING"
          ? "bg-yellow-100 text-yellow-700 border-yellow-300"
          : "bg-gray-100 text-gray-700 border-gray-300";
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${color}`}
    >
      {status}
    </span>
  );
}

function DeliveryBadge({ status }) {
  const color =
    status === "DELIVERED"
      ? "bg-green-100 text-green-700 border-green-300"
      : status === "OUT_FOR_DELIVERY"
        ? "bg-blue-100 text-blue-700 border-blue-300"
        : status === "CANCELLED"
          ? "bg-red-100 text-red-700 border-red-300"
          : status === "PENDING"
            ? "bg-yellow-100 text-yellow-700 border-yellow-300"
            : "bg-gray-100 text-gray-700 border-gray-300";
  return status ? (
    <span
      className={`inline-block px-2 py-0.5 rounded-full border text-xs font-medium ${color}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  ) : (
    <span className="inline-block px-2 py-0.5 rounded-full border text-xs font-medium bg-gray-50 text-gray-400 border-gray-200">
      N/A
    </span>
  );
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Function to group consecutive bookings by user and car
  const groupBookings = (bookings) => {
    if (!bookings || bookings.length === 0) return [];

    // Sort bookings by createdAt (most recent first), then by user, car, and date
    const sorted = [...bookings].sort((a, b) => {
      // First priority: most recently created bookings
      const createdAtDiff = new Date(b.createdAt) - new Date(a.createdAt);
      if (createdAtDiff !== 0) return createdAtDiff;

      // Secondary sorting for same creation time
      if (a.userId !== b.userId) return a.userId.localeCompare(b.userId);
      if (a.carId !== b.carId) return a.carId.localeCompare(b.carId);
      return new Date(a.bookingDate) - new Date(b.bookingDate);
    });

    const grouped = [];
    let currentGroup = null;

    for (const booking of sorted) {
      const bookingDate = new Date(booking.bookingDate);

      if (
        !currentGroup ||
        currentGroup.userId !== booking.userId ||
        currentGroup.carId !== booking.carId ||
        currentGroup.status !== booking.status ||
        currentGroup.deliveryPreference !== booking.deliveryPreference
      ) {
        // Start new group
        currentGroup = {
          id: booking.id, // Use first booking's ID as group ID
          userId: booking.userId,
          carId: booking.carId,
          user: booking.user,
          car: booking.car,
          status: booking.status,
          deliveryPreference: booking.deliveryPreference,
          deliveryAddress: booking.deliveryAddress,
          deliveryStatus: booking.deliveryStatus,
          notes: booking.notes,
          startDate: bookingDate,
          endDate: bookingDate,
          bookingIds: [booking.id], // Track all booking IDs in this group
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt,
        };
        grouped.push(currentGroup);
      } else {
        // Check if this booking is consecutive to the current group
        const dayAfterEnd = new Date(currentGroup.endDate);
        dayAfterEnd.setDate(dayAfterEnd.getDate() + 1);

        if (bookingDate.getTime() === dayAfterEnd.getTime()) {
          // Extend current group
          currentGroup.endDate = bookingDate;
          currentGroup.bookingIds.push(booking.id);
          // Update other fields if they've changed
          currentGroup.deliveryStatus = booking.deliveryStatus;
          currentGroup.notes = booking.notes;
          currentGroup.updatedAt = booking.updatedAt;
          // Keep the most recent createdAt for prioritization
          if (new Date(booking.createdAt) > new Date(currentGroup.createdAt)) {
            currentGroup.createdAt = booking.createdAt;
          }
        } else {
          // Gap in dates, start new group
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
            notes: booking.notes,
            startDate: bookingDate,
            endDate: bookingDate,
            bookingIds: [booking.id],
            createdAt: booking.createdAt,
            updatedAt: booking.updatedAt,
          };
          grouped.push(currentGroup);
        }
      }
    }

    // Sort the final grouped results by createdAt (most recent first) to prioritize recently booked cars
    return grouped.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  };

  useEffect(() => {
    async function fetchBookings() {
      try {
        const res = await fetch("/api/admin/bookings");
        const data = await res.json();
        const rawBookings = data.bookings || [];
        const groupedBookings = groupBookings(rawBookings);
        setBookings(groupedBookings);
      } catch (e) {
        toast({
          title: "Fetch failed",
          description: "Could not fetch bookings.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, []);

  const handleStatusChange = async (groupedBooking, status) => {
    try {
      // Update all bookings in the group
      const updatePromises = groupedBooking.bookingIds.map((bookingId) =>
        fetch("/api/admin/bookings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: bookingId, status }),
        })
      );

      const results = await Promise.all(updatePromises);
      const failedUpdates = results.filter((res) => !res.ok);

      if (failedUpdates.length > 0) {
        throw new Error(`Failed to update ${failedUpdates.length} booking(s)`);
      }

      // Update the grouped booking in state
      setBookings((prev) =>
        prev.map((b) => (b.id === groupedBooking.id ? { ...b, status } : b))
      );

      const dayCount = groupedBooking.bookingIds.length;
      toast({
        title: "Status updated",
        description: `${dayCount} day${dayCount > 1 ? "s" : ""} of booking status changed to ${status}.`,
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Update failed",
        description: "Could not update booking: " + (e.message || e),
        variant: "destructive",
      });
    }
  };

  const handleDeliveryStatusChange = async (groupedBooking, deliveryStatus) => {
    try {
      // Update all bookings in the group
      const updatePromises = groupedBooking.bookingIds.map((bookingId) =>
        fetch("/api/admin/bookings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: bookingId, deliveryStatus }),
        })
      );

      const results = await Promise.all(updatePromises);
      const failedUpdates = results.filter((res) => !res.ok);

      if (failedUpdates.length > 0) {
        throw new Error(`Failed to update ${failedUpdates.length} booking(s)`);
      }

      // Update the grouped booking in state
      setBookings((prev) =>
        prev.map((b) =>
          b.id === groupedBooking.id ? { ...b, deliveryStatus } : b
        )
      );

      const dayCount = groupedBooking.bookingIds.length;
      toast({
        title: "Delivery status updated",
        description: `${dayCount} day${dayCount > 1 ? "s" : ""} of booking delivery status changed to ${deliveryStatus.replace(/_/g, " ")}.`,
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Update failed",
        description: "Could not update delivery status: " + (e.message || e),
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (groupedBooking) => {
    try {
      // Delete all bookings in the group
      const deletePromises = groupedBooking.bookingIds.map((bookingId) =>
        fetch("/api/admin/bookings", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: bookingId }),
        })
      );

      const results = await Promise.all(deletePromises);
      const failedDeletes = results.filter((res) => !res.ok);

      if (failedDeletes.length > 0) {
        throw new Error(`Failed to delete ${failedDeletes.length} booking(s)`);
      }

      // Remove the grouped booking from state
      setBookings((prev) => prev.filter((b) => b.id !== groupedBooking.id));

      const dayCount = groupedBooking.bookingIds.length;
      toast({
        title: "Booking deleted",
        description: `${dayCount} day${dayCount > 1 ? "s" : ""} of booking have been successfully deleted.`,
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Delete failed",
        description: "Could not delete booking: " + (e.message || e),
        variant: "destructive",
      });
    }
    setConfirmDeleteId(null);
  };

  const filtered = bookings.filter(
    (b) =>
      (b.user?.email?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (b.user?.name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (b.car?.make?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (b.car?.model?.toLowerCase() || "").includes(search.toLowerCase())
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-100/60 via-orange-100/40 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 py-8 md:py-16 overflow-hidden">
      {/* Decorative blurred car image background */}
      <img
        src="/cars/1751333461530_2.webp"
        alt="Car background"
        className="pointer-events-none select-none absolute opacity-10 blur-2xl scale-150 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ zIndex: 0 }}
      />
      <div className="w-full max-w-5xl z-10 mx-auto px-2 md:px-8">
        <div className="mb-8 flex flex-col gap-2 md:gap-4">
          <h1 className="text-2xl md:text-3xl font-bold rentify-gradient">
            Bookings
          </h1>
          <p className="text-neutral-500 text-base md:text-lg">
            Manage all car rental bookings, approve or reject requests, and
            update delivery status. Recently booked cars appear first with a
            green badge.
          </p>
        </div>
        <div className="mb-8 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by user, car, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-modern w-full pl-12 pr-4 py-3 text-lg shadow-lg focus:ring-2 focus:ring-primary/60 bg-white/90 dark:bg-neutral-800/90 border-0"
              style={{ boxShadow: "0 2px 16px 0 rgba(37,99,235,0.07)" }}
              autoComplete="off"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/70 pointer-events-none">
              <svg
                width="22"
                height="22"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-3.5-3.5"
                />
              </svg>
            </span>
          </div>
        </div>
        <div className="space-y-10">
          {loading ? (
            [...Array(5)].map((_, i) => (
              <Card
                key={i}
                className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10"
              >
                <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-center animate-pulse">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <div className="flex-1 w-full space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                  <Skeleton className="h-8 w-32" />
                </CardContent>
              </Card>
            ))
          ) : filtered.length > 0 ? (
            filtered.map((b) => {
              // Check if booking is recent (within 24 hours)
              const now = new Date();
              const createdAt = new Date(b.createdAt);
              const hoursDiff = (now - createdAt) / (1000 * 60 * 60);
              const isRecentlyBooked = hoursDiff <= 24;

              return (
                <Card
                  key={b.id}
                  className={`rounded-2xl bg-white/95 dark:bg-neutral-900/95 ring-0 ${
                    isRecentlyBooked
                      ? "border-2 border-green-300 dark:border-green-600 shadow-lg shadow-green-100 dark:shadow-green-900/20"
                      : "border border-neutral-200 dark:border-neutral-800"
                  }`}
                >
                  <CardContent className="p-6 md:p-10 flex flex-col md:flex-row md:gap-8 gap-6 md:items-center items-stretch bg-gradient-to-br from-white via-blue-50 to-orange-50 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                    {/* Left: User & Car Info */}
                    <div className="flex flex-row md:flex-col gap-4 md:gap-6 items-center md:items-start w-full md:w-1/4">
                      {/* User avatar and info */}
                      <div className="flex flex-col items-center md:items-start gap-2">
                        <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
                          {b.user?.image ? (
                            <img
                              src={b.user.image}
                              alt={b.user.name || b.user.email}
                              className="object-cover w-full h-full"
                            />
                          ) : (
                            <span className="text-2xl font-bold text-primary/60">
                              {b.user?.name?.[0] || b.user?.email?.[0] || "U"}
                            </span>
                          )}
                        </div>
                        <div className="text-center md:text-left">
                          <div className="font-semibold text-base md:text-lg">
                            {b.user?.name || b.user?.email}
                          </div>
                          <div className="text-xs md:text-sm text-neutral-500">
                            {b.user?.email}
                          </div>
                        </div>
                      </div>
                      {/* Car image and info */}
                      <div className="flex flex-col items-center md:items-start gap-2 w-full">
                        <div className="w-full flex justify-center md:justify-start">
                          {b.car?.images && b.car.images.length > 0 ? (
                            <img
                              src={b.car.images[0]}
                              alt={b.car.make + " " + b.car.model}
                              className="object-cover rounded-xl border border-primary/10 bg-neutral-100 dark:bg-neutral-800"
                              style={{ width: "120px", height: "80px" }}
                            />
                          ) : b.car?.image ? (
                            <img
                              src={b.car.image}
                              alt={b.car.make + " " + b.car.model}
                              className="object-cover rounded-xl border border-primary/10 bg-neutral-100 dark:bg-neutral-800"
                              style={{ width: "120px", height: "80px" }}
                            />
                          ) : (
                            <span className="flex items-center justify-center w-[120px] h-[80px] rounded-xl bg-neutral-100 dark:bg-neutral-800 text-3xl text-primary/50 border border-primary/10">
                              🚗
                            </span>
                          )}
                        </div>
                        <div className="text-center md:text-left w-full">
                          <div className="font-semibold text-sm md:text-base">
                            {b.car?.make} {b.car?.model}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {b.car?.year}
                          </div>
                          {/* Recently Booked Badge */}
                          {(() => {
                            const now = new Date();
                            const createdAt = new Date(b.createdAt);
                            const hoursDiff =
                              (now - createdAt) / (1000 * 60 * 60);
                            return hoursDiff <= 24 ? (
                              <div className="mt-1">
                                <span className="inline-block px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700">
                                  🆕 Recently Booked
                                </span>
                              </div>
                            ) : null;
                          })()}
                        </div>
                      </div>
                    </div>
                    {/* Center: Delivery Info */}
                    <div className="flex flex-col gap-2 w-full md:w-1/2 px-0 md:px-8">
                      <div className="text-xs md:text-sm text-neutral-500 font-medium">
                        Pickup/Delivery Preference
                      </div>
                      <div className="font-medium mb-1 text-center md:text-left text-base md:text-lg">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            b.deliveryPreference === "DELIVERY"
                              ? "bg-blue-100 text-blue-700 border-blue-300"
                              : "bg-green-100 text-green-700 border-green-300"
                          }`}
                        >
                          {b.deliveryPreference === "DELIVERY"
                            ? "🚚 Delivery"
                            : "📍 Pickup"}
                        </span>
                      </div>
                      {b.deliveryPreference === "DELIVERY" && (
                        <>
                          <div className="text-xs md:text-sm text-neutral-500 font-medium">
                            Delivery Address
                          </div>
                          <div className="font-medium mb-1 text-center md:text-left text-sm md:text-base">
                            {b.deliveryAddress || (
                              <span className="text-neutral-400">N/A</span>
                            )}
                          </div>
                        </>
                      )}
                      <div className="flex items-center gap-2">
                        <DeliveryBadge status={b.deliveryStatus} />
                        <select
                          className="rounded border px-2 py-1 text-xs bg-white dark:bg-neutral-800"
                          value={b.deliveryStatus || ""}
                          onChange={(e) =>
                            handleDeliveryStatusChange(b, e.target.value)
                          }
                        >
                          <option value="">Set status</option>
                          <option value="PENDING">Pending</option>
                          <option value="OUT_FOR_DELIVERY">
                            Out for Delivery
                          </option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </div>
                    </div>
                    {/* Right: Booking Info & Actions */}
                    <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-1/4">
                      <div className="flex flex-col items-center md:items-end gap-2">
                        <StatusBadge status={b.status} />
                        <div className="text-center md:text-right">
                          <div className="text-xs text-neutral-500 font-medium">
                            Rental Period
                          </div>
                          <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                            {b.startDate && b.endDate
                              ? b.startDate.getTime() === b.endDate.getTime()
                                ? // Single day booking
                                  new Date(b.startDate).toLocaleDateString(
                                    undefined,
                                    {
                                      year: "numeric",
                                      month: "short",
                                      day: "numeric",
                                    }
                                  )
                                : // Multi-day booking
                                  `${new Date(b.startDate).toLocaleDateString(
                                    undefined,
                                    {
                                      month: "short",
                                      day: "numeric",
                                    }
                                  )} - ${new Date(b.endDate).toLocaleDateString(
                                    undefined,
                                    {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    }
                                  )}`
                              : "-"}
                          </div>
                          <div className="text-xs text-neutral-400 mt-1">
                            {b.bookingIds
                              ? `${b.bookingIds.length} day${b.bookingIds.length > 1 ? "s" : ""}`
                              : "1 day"}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap justify-center md:justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-1 rounded-full"
                          disabled={b.status === "CONFIRMED"}
                          onClick={() => handleStatusChange(b, "CONFIRMED")}
                        >
                          <Check size={16} /> Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-1 rounded-full"
                          disabled={b.status === "CANCELLED"}
                          onClick={() => handleStatusChange(b, "CANCELLED")}
                        >
                          <X size={16} /> Reject
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="flex items-center gap-1 rounded-full"
                          onClick={() => setConfirmDeleteId(b)}
                        >
                          <Trash2 size={16} /> Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="text-neutral-400 text-center py-12">
              No bookings found.
            </div>
          )}
        </div>
      </div>
      {/* Delete confirmation dialog */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl p-6 w-full max-w-md flex flex-col items-center">
            <div className="text-lg font-semibold mb-2 text-center">
              Delete Booking?
            </div>
            <div className="text-neutral-600 dark:text-neutral-300 mb-4 text-center">
              Are you sure you want to delete this{" "}
              {confirmDeleteId.bookingIds
                ? `${confirmDeleteId.bookingIds.length} day${confirmDeleteId.bookingIds.length > 1 ? "s" : ""} booking`
                : "booking"}
              ? This action cannot be undone.
            </div>
            {confirmDeleteId.car && (
              <div className="text-sm text-neutral-500 mb-4 text-center">
                {confirmDeleteId.car.make} {confirmDeleteId.car.model} -{" "}
                {confirmDeleteId.user?.name || confirmDeleteId.user?.email}
              </div>
            )}
            <div className="flex gap-4 w-full justify-center">
              <Button
                variant="destructive"
                onClick={() => handleDelete(confirmDeleteId)}
              >
                Yes, Delete
              </Button>
              <Button
                variant="outline"
                onClick={() => setConfirmDeleteId(null)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
      <style jsx global>{`
        .input-modern {
          @apply border rounded-xl px-4 py-2 bg-white/80 dark:bg-neutral-800/80 focus:outline-none focus:ring-2 focus:ring-primary/60 shadow-sm transition-all placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-base font-medium;
        }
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

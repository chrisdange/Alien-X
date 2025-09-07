"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function PaymentSuccess() {
  const [bookingStatus, setBookingStatus] = useState("processing");
  const [error, setError] = useState(null);
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    async function createBookingFromPayment() {
      if (!sessionId) {
        setError("No session ID found");
        setBookingStatus("error");
        return;
      }

      try {
        const response = await fetch("/api/create-booking-from-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });

        if (response.ok) {
          setBookingStatus("success");
        } else {
          const errorData = await response.json();
          setError(errorData.error || "Failed to create booking");
          setBookingStatus("error");
        }
      } catch (err) {
        setError("Network error: " + err.message);
        setBookingStatus("error");
      }
    }

    createBookingFromPayment();
  }, [sessionId]);

  if (bookingStatus === "processing") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-white dark:from-neutral-900 dark:via-blue-950/30 dark:to-neutral-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.05),transparent_50%)]"></div>

        <div className="relative z-10 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800/50 p-12 flex flex-col items-center max-w-md w-full mx-4">
          {/* Enhanced loading spinner */}
          <div className="relative mb-8">
            <div className="animate-spin h-20 w-20 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full"></div>
            <div className="absolute inset-0 animate-pulse">
              <div
                className="h-20 w-20 border-4 border-transparent border-t-blue-400 dark:border-t-blue-300 rounded-full animate-spin"
                style={{
                  animationDuration: "1.5s",
                  animationDirection: "reverse",
                }}
              ></div>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Processing Your Booking
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-2">
              Please wait while we confirm your booking.
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              This usually takes just a few seconds...
            </p>
          </div>

          {/* Progress dots */}
          <div className="flex space-x-2 mt-8">
            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  if (bookingStatus === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50/80 via-rose-50/60 to-white dark:from-neutral-900 dark:via-red-950/30 dark:to-neutral-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.05),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(244,63,94,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(244,63,94,0.05),transparent_50%)]"></div>

        <div className="relative z-10 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800/50 p-12 flex flex-col items-center max-w-lg w-full mx-4">
          {/* Error icon */}
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
              <svg
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-600 to-rose-600 dark:from-red-400 dark:to-rose-400 bg-clip-text text-transparent">
              Booking Error
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-2">
              Payment was successful, but there was an issue creating your
              booking:
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 rounded-lg p-3 font-medium">
              {error}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <a
              href="/contact"
              className="flex-1 px-8 py-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-2xl font-semibold text-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Support
            </a>
            <a
              href="/"
              className="flex-1 px-8 py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium text-center transition-all duration-200"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50/80 via-emerald-50/60 to-white dark:from-neutral-900 dark:via-green-950/30 dark:to-neutral-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.05),transparent_50%)]"></div>

      <div className="relative z-10 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800/50 p-12 flex flex-col items-center max-w-lg w-full mx-4">
        {/* Success icon with animation */}
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <svg
              className="h-12 w-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          {/* Celebration rings */}
          <div className="absolute inset-0 rounded-full border-4 border-green-200 dark:border-green-800 animate-ping"></div>
          <div
            className="absolute inset-0 rounded-full border-2 border-green-300 dark:border-green-700 animate-ping"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
            Booking Confirmed!
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-2">
            Thank you for your booking. Your payment was received and your
            booking has been created successfully.
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            You'll receive a confirmation email shortly with all the details.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <a
            href="/"
            className="flex-1 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-2xl font-semibold text-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Back to Home
          </a>
          <a
            href="/cars"
            className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-semibold text-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Browse More Cars
          </a>
        </div>

        {/* Additional action */}
        <div className="mt-6 w-full">
          <a
            href="/my-bookings"
            className="w-full px-8 py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium text-center transition-all duration-200 block"
          >
            View My Bookings
          </a>
        </div>
      </div>
    </div>
  );
}

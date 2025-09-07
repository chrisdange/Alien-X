"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useUser } from "@clerk/nextjs";

async function createCheckoutSession(bookingDetails) {
  const response = await fetch("/api/create-stripe-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingDetails),
  });
  if (!response.ok) {
    throw new Error("Failed to create checkout session");
  }
  return await response.json();
}

export function CheckoutButton({
  carId,
  carName,
  pricePerDay,
  startDate,
  endDate,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();

  const handleCheckout = async () => {
    setIsLoading(true);

    try {
      // Calculate the number of days between start and end dates
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.round(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Calculate service fee (10% of total)
      const serviceFee = Math.round(pricePerDay * days * 0.1);
      const price = pricePerDay * days + serviceFee;
      const userEmail =
        user?.primaryEmailAddress?.emailAddress || user?.emailAddress || "";

      const bookingDetails = {
        carId,
        carName,
        price, // total price
        userEmail,
        startDate,
        endDate,
        days,
        serviceFee,
      };

      const { url } = await createCheckoutSession(bookingDetails);

      // Redirect to Stripe Checkout
      window.location.href = url;
    } catch (error) {
      console.error("Error during checkout:", error);
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleCheckout}
      disabled={isLoading}
      className="w-full rentify-gradient text-white hover:opacity-90 transition-opacity"
    >
      {isLoading ? (
        <>
          <LoadingSpinner size="sm" variant="neutral" className="mr-2" />
          Processing...
        </>
      ) : (
        "Proceed to Checkout"
      )}
    </Button>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart } from "lucide-react";

export default function SavedCarsPage() {
  const { user } = useUser();
  const [savedCars, setSavedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSavedCars() {
      setLoading(true);
      try {
        const res = await fetch("/api/saved-cars");
        const data = await res.json();
        setSavedCars(data.cars || []);
      } catch {
        setSavedCars([]);
      } finally {
        setLoading(false);
      }
    }
    fetchSavedCars();
  }, []);

  if (loading) {
    return (
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-80 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Heart className="text-pink-500" /> Saved Cars
        </h1>
        {savedCars.length === 0 ? (
          <div className="text-neutral-500">No saved cars yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {savedCars.map((car) => (
              <Card key={car.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <Link href={`/cars/${car.id}`}>
                    <Image
                      src={car.images?.[0] || "/cars/placeholder.jpg"}
                      alt={car.make + " " + car.model}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <div className="font-bold text-lg">
                        {car.make} {car.model}
                      </div>
                      <div className="text-neutral-600 text-sm">
                        ₦{car.price} / day
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <footer className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Rentify Motors. All rights reserved.
      </footer>
    </div>
  );
}

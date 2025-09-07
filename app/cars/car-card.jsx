import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Share2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "@/components/ui/toast";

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

export function CarCard({ car, user }) {
  const [isFavorite, setIsFavorite] = useFavorite(car.id, user);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  // Debug: log user prop
  if (typeof window !== "undefined") {
    console.log("CarCard user:", user);
  }
  // Helper for login redirect
  const handleLoginRedirect = () => {
    toast("Please log in to favorite cars");
  };

  const handleShare = () => {
    if (navigator.share && car) {
      navigator.share({
        title: `${car.make} ${car.model}`,
        text: `Check out this car on Rentify!`,
        url: window.location.origin + `/cars/${car.id}`,
      });
    } else if (car) {
      navigator.clipboard.writeText(window.location.origin + `/cars/${car.id}`);
      alert("Link copied to clipboard");
    }
  };

  return (
    <Card className="overflow-hidden group border-neutral-200 dark:border-neutral-800/60 bg-white dark:bg-neutral-950/90 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm theme-transition">
      <div className="aspect-[4/3] relative overflow-hidden bg-neutral-100 dark:bg-neutral-800/80">
        <Image
          src={
            car.images && car.images.length > 0
              ? car.images[0]
              : "/placeholder.svg"
          }
          alt={car.make + " " + car.model}
          fill
          unoptimized={true}
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />

        {/* Enhanced Status Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md shadow-lg ${
              car.status === "AVAILABLE"
                ? "bg-green-100/95 dark:bg-green-900/90 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-700/50"
                : "bg-red-100/95 dark:bg-red-900/90 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-700/50"
            }`}
          >
            {car.status === "AVAILABLE" ? "Available" : "Booked"}
          </span>
        </div>

        {/* Enhanced Favorite and Share buttons */}
        <div className="absolute top-3 right-3 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            aria-label={
              user
                ? isFavorite
                  ? "Remove from favorites"
                  : "Add to favorites"
                : "Login to favorite"
            }
            className={`rounded-full p-2.5 bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/50 dark:border-neutral-700/50 shadow-lg backdrop-blur-md hover:shadow-xl transition-all duration-200 ${
              user
                ? "hover:scale-110 " +
                  (isFavorite
                    ? "text-pink-500 dark:text-pink-400 bg-pink-50/90 dark:bg-pink-900/20"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-pink-500 dark:hover:text-pink-400")
                : "text-neutral-400 dark:text-neutral-500 opacity-60 cursor-pointer"
            }`}
            disabled={favoriteLoading}
            title={user ? undefined : "Login to favorite cars"}
            onClick={async (e) => {
              e.preventDefault();
              // Stricter check: must have user and user.id
              if (!user || !user.id) {
                handleLoginRedirect();
                return;
              }
              setFavoriteLoading(true);
              try {
                const method = isFavorite ? "DELETE" : "POST";
                await fetch(`/api/cars/${car.id}/favorite`, { method });
                setIsFavorite(!isFavorite);
              } finally {
                setFavoriteLoading(false);
              }
            }}
          >
            <Heart
              className="h-5 w-5"
              fill={isFavorite && user ? "#ec4899" : "none"}
            />
          </button>
          <button
            aria-label="Share car"
            className="rounded-full p-2.5 bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/50 dark:border-neutral-700/50 shadow-lg backdrop-blur-md hover:shadow-xl hover:scale-110 transition-all duration-200 text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400"
            onClick={handleShare}
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent dark:from-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-6 bg-white dark:bg-neutral-950/50 backdrop-blur-sm">
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-xl text-neutral-900 dark:text-neutral-100 mb-1 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
              {car.make} {car.model}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
              {car.year} • {car.bodyType}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 rounded-full font-medium border border-neutral-200 dark:border-neutral-700/50">
                {car.fuelType}
              </span>
              <span className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 rounded-full font-medium border border-neutral-200 dark:border-neutral-700/50">
                {car.transmission}
              </span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary dark:text-blue-400 break-words">
                ₦{Number(car.price).toLocaleString()}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                per day
              </div>
            </div>
          </div>

          <Button
            asChild
            className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 hover:from-blue-700 hover:to-purple-700 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] font-semibold"
          >
            <Link href={`/cars/${car.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Users, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

export function FeaturedCars() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteLoading, setFavoriteLoading] = useState({});
  const { user } = useUser ? useUser() : { user: null };

  // Fetch user's favorite car IDs once
  useEffect(() => {
    if (!user) return;
    fetch(`/api/saved-cars`)
      .then((res) => res.json())
      .then((data) => {
        setFavoriteIds(data.cars?.map((c) => c.id) || []);
      });
  }, [user]);

  useEffect(() => {
    async function fetchCars() {
      try {
        const res = await fetch("/api/featured-cars");
        if (!res.ok) {
          setFeaturedCars([]);
          setLoading(false);
          return;
        }
        const text = await res.text();
        if (!text) {
          setFeaturedCars([]);
        } else {
          const data = JSON.parse(text);
          setFeaturedCars(data.cars || []);
        }
      } catch {
        setFeaturedCars([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCars();
  }, []);

  return (
    <section className="rentify-section bg-white dark:bg-neutral-900">
      <div className="rentify-container">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 dark:bg-primary/20 rounded-full text-primary font-semibold text-sm mb-6">
            🚗 Our Premium Fleet
          </div>
          <h2 className="rentify-heading rentify-text-gradient mb-6">
            Choose from Our Carefully Curated Selection
          </h2>
          <p className="rentify-subheading">
            Discover our most popular cars that offer the perfect blend of
            comfort, style, and performance for every occasion
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {loading ? (
            <div className="text-gray-500 dark:text-gray-400">Loading...</div>
          ) : featuredCars.length === 0 ? (
            <div className="text-gray-500 dark:text-gray-400">
              No featured cars available.
            </div>
          ) : (
            featuredCars.map((car) => {
              const isFavorite = favoriteIds.includes(car.id);
              const handleShare = () => {
                if (navigator.share && car) {
                  navigator.share({
                    title: `${car.make} ${car.model}`,
                    text: `Check out this car on Rentify!`,
                    url: window.location.origin + `/cars/${car.id}`,
                  });
                } else if (car) {
                  navigator.clipboard.writeText(
                    window.location.origin + `/cars/${car.id}`
                  );
                  alert("Link copied to clipboard");
                }
              };
              return (
                <Card
                  key={car.id}
                  className="overflow-hidden rentify-card-hover border-neutral-200 group dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={
                        car.images && car.images.length > 0
                          ? car.images[0]
                          : "/placeholder.svg"
                      }
                      alt={car.make + " " + car.model}
                      fill
                      unoptimized={true}
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <Badge
                      className="absolute top-3 left-3 bg-white/80 hover:bg-white text-primary backdrop-blur-sm dark:bg-neutral-900/80 dark:hover:bg-neutral-900 dark:text-primary-foreground"
                      variant="outline"
                    >
                      {car.bodyType}
                    </Badge>
                    {/* Favorite and Share buttons */}
                    <div className="absolute top-3 right-3 flex gap-2 z-10">
                      <button
                        aria-label={
                          isFavorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                        className={`rounded-full p-2 bg-white/80 dark:bg-neutral-900/80 border shadow hover:scale-110 transition ${
                          isFavorite ? "text-pink-500" : "text-neutral-400"
                        }`}
                        disabled={!!favoriteLoading[car.id]}
                        onClick={async (e) => {
                          e.preventDefault();
                          setFavoriteLoading((prev) => ({
                            ...prev,
                            [car.id]: true,
                          }));
                          try {
                            const method = isFavorite ? "DELETE" : "POST";
                            await fetch(`/api/cars/${car.id}/favorite`, {
                              method,
                            });
                            // Update favoriteIds state
                            setFavoriteIds((prev) =>
                              isFavorite
                                ? prev.filter((id) => id !== car.id)
                                : [...prev, car.id]
                            );
                          } finally {
                            setFavoriteLoading((prev) => ({
                              ...prev,
                              [car.id]: false,
                            }));
                          }
                        }}
                      >
                        <Heart fill={isFavorite ? "#ec4899" : "none"} />
                      </button>
                      <button
                        aria-label="Share car"
                        className="rounded-full p-2 bg-white/80 dark:bg-neutral-900/80 border shadow hover:scale-110 transition text-blue-500"
                        onClick={(e) => {
                          e.preventDefault();
                          handleShare();
                        }}
                      >
                        <Share2 />
                      </button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-lg text-neutral-900 dark:text-neutral-50">
                        {car.make} {car.model}
                      </h3>
                      <div className="flex items-center">
                        <span className="ml-1 text-sm font-medium text-neutral-900 dark:text-neutral-50">
                          {car.year}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center mt-2 text-neutral-600 dark:text-neutral-400">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="text-sm">{car.seats || 5} seats</span>
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary">
                          ₦{Number(car.price).toLocaleString()}
                        </span>
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          {" "}
                          / day
                        </span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full rentify-button-primary" asChild>
                      <Link href={`/cars/${car.id}`}>View Details</Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })
          )}
        </div>
        <div className="flex justify-center mt-10">
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white dark:border-primary/70 dark:text-primary-foreground"
            asChild
          >
            <Link href="/cars">View All Cars</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";

export default function CarImage({ src, alt }) {
  const [imageError, setImageError] = useState(false);

  // If no src or image failed to load, show fallback
  if (!src || imageError) {
    return (
      <div className="w-16 h-12 flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded border border-neutral-200 dark:border-neutral-700">
        <span className="text-2xl text-neutral-400">🚗</span>
      </div>
    );
  }

  // Normalize image path - ensure it starts with /
  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;

  return (
    <img
      src={normalizedSrc}
      alt={alt || "Car"}
      className="w-16 h-12 object-cover rounded border border-neutral-200 dark:border-neutral-700"
      onError={() => setImageError(true)}
      onLoad={() => setImageError(false)}
    />
  );
}

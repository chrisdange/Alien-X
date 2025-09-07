import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Check if we're running in admin mode (port 3005)
export function isAdminMode() {
  if (typeof window !== "undefined") {
    // Client-side: check the current port
    return window.location.port === "3005";
  } else {
    // Server-side: check environment variable (only when explicitly set by admin scripts)
    return process.env.ADMIN_MODE === "true";
  }
}

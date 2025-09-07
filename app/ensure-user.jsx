"use client";
import { useEffect } from "react";
import { ensureUserInDbClient } from "@/lib/checkUser";

export default function EnsureUser() {
  useEffect(() => {
    ensureUserInDbClient().catch((e) => {
      // Optionally handle error
      console.error("Failed to ensure user in DB", e);
    });
  }, []);
  return null;
}

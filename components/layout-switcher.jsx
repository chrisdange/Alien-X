"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Sidebar } from "@/app/admin/_components/sidebar";
import AdminSettings from "@/components/admin-settings";

export default function LayoutSwitcher({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if we're on admin port (3005) - this is the primary indicator
    const currentPort = window.location.port;
    const isAdminPort = currentPort === "3005";

    console.log("LayoutSwitcher - Current port:", currentPort);
    console.log("LayoutSwitcher - Is admin port:", isAdminPort);

    setIsAdmin(isAdminPort);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (isAdmin) {
    // Admin Layout
    return (
      <div className="h-screen flex">
        {/* Admin Sidebar */}
        <div className="w-64 flex-shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Rentify Admin
              </h1>
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-500">
                  Running on port 3005 (Admin Mode)
                </div>
                <AdminSettings />
              </div>
            </div>
            {children}
          </div>
        </main>
      </div>
    );
  }

  // User Layout (default)
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}

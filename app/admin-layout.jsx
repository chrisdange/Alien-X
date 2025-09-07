import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Sidebar } from "./admin/_components/sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Rentflix Admin - Car Rental Management",
  description: "Admin dashboard for managing cars, users, and bookings",
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ClerkProvider>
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
                    Admin Dashboard
                  </h1>
                  <div className="text-sm text-gray-500">
                    Running on port 3005 (Admin Mode)
                  </div>
                </div>
                {children}
              </div>
            </main>
          </div>
        </ClerkProvider>
      </body>
    </html>
  );
}

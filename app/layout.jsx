import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import LayoutSwitcher from "@/components/layout-switcher";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Rentflix - Car Rental Platform",
  description: "Car rental marketplace and admin dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                // Force light mode on initial load
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="light">
          <ClerkProvider>
            <LayoutSwitcher>{children}</LayoutSwitcher>
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

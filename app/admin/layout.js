import { SiteHeader } from "@/components/site-header";
import { Sidebar } from "./_components/sidebar";
import Link from "next/link";

export default function AdminLayout({ children }) {
  // Always return children without additional layout since the main layout handles everything
  return <>{children}</>;
}

"use client";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPayments() {
      try {
        const res = await fetch("/api/admin/payments");
        if (!res.ok) throw new Error("Failed to fetch payments");
        const data = await res.json();
        setPayments(data.payments || []);
      } catch (e) {
        setPayments([]);
      } finally {
        setLoading(false);
      }
    }
    fetchPayments();
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100/60 via-orange-100/40 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 py-8 md:py-16 overflow-hidden">
      <div className="w-full max-w-6xl z-10 mx-auto px-2 md:px-8">
        {/* Header removed as requested */}
        <Card className="shadow-2xl border-0 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10 w-full">
          <CardHeader>
            <CardTitle>All Payments</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0 w-full">
            <table className="min-w-full rounded-2xl overflow-hidden bg-white/80 dark:bg-neutral-900/80 text-base border-separate border-spacing-0">
              <thead className="bg-gradient-to-r from-primary/10 to-orange-100/10 dark:from-primary/20 dark:to-orange-900/10 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    User
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    Car
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-primary/90 border-b border-primary/10">
                    Reference
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i}>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-24" />
                      </td>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-32" />
                      </td>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-16" />
                      </td>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-20" />
                      </td>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-20" />
                      </td>
                      <td className="px-6 py-3">
                        <Skeleton className="h-4 w-32" />
                      </td>
                    </tr>
                  ))
                ) : payments.length > 0 ? (
                  payments.map((p) => (
                    <tr key={p.id}>
                      <td className="px-6 py-3">{p.user?.email || "-"}</td>
                      <td className="px-6 py-3">
                        {p.car?.make} {p.car?.model}
                      </td>
                      <td className="px-6 py-3">
                        ₦{Number(p.amount).toLocaleString()}
                      </td>
                      <td className="px-6 py-3">{p.status}</td>
                      <td className="px-6 py-3">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3">
                        {p.paystackReference || "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-6 py-3 text-neutral-400" colSpan={6}>
                      No payments found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

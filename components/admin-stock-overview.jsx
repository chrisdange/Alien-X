"use client";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Package, TrendingDown } from "lucide-react";

export default function AdminStockOverview() {
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStockData() {
      try {
        const res = await fetch("/api/admin/stock");
        if (!res.ok) throw new Error("Failed to fetch stock data");
        const data = await res.json();
        setStockData(data);
      } catch (error) {
        console.error("Error fetching stock data:", error);
        setStockData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchStockData();
    
    // Refresh stock data every 30 seconds
    const interval = setInterval(fetchStockData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            <Skeleton className="h-6 w-32" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex justify-between items-center">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!stockData) {
    return (
      <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Stock Data Unavailable
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-neutral-600 dark:text-neutral-400">
            Unable to load stock information.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
          <Package className="h-5 w-5" />
          Stock Overview
        </CardTitle>
        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          Total Stock: <span className="font-semibold text-blue-600 dark:text-blue-400">{stockData.totalStock}</span> cars
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Stock by Brand */}
          <div className="space-y-2">
            <h4 className="font-medium text-neutral-800 dark:text-neutral-200">Stock by Brand</h4>
            {stockData.stockByBrand.length > 0 ? (
              stockData.stockByBrand.map((brand) => (
                <div key={brand.brand} className="flex justify-between items-center py-2 px-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-neutral-800 dark:text-neutral-200">
                      {brand.brand}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      ({brand.modelCount} models)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${
                      brand.totalStock < 3 
                        ? 'text-red-600 dark:text-red-400' 
                        : brand.totalStock < 5 
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-green-600 dark:text-green-400'
                    }`}>
                      {brand.totalStock}
                    </span>
                    {brand.totalStock < 3 && (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-neutral-500 dark:text-neutral-400 text-sm">No stock data available</p>
            )}
          </div>

          {/* Low Stock Alerts */}
          {stockData.lowStockBrands.length > 0 && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-4 w-4 text-red-600" />
                <span className="font-medium text-red-800 dark:text-red-200">Low Stock Alert</span>
              </div>
              <div className="text-sm text-red-700 dark:text-red-300">
                {stockData.lowStockBrands.map(brand => 
                  `${brand.brand} (${brand.stock} left)`
                ).join(', ')}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

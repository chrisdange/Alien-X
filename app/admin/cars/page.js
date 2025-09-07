"use client";
import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Edit,
  Trash2,
  Car,
  BarChart3,
  Package,
  CheckSquare,
  Square,
} from "lucide-react";
import CarImage from "./_CarImage";
import toast from "./_toast";

export default function AdminCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredCars, setFilteredCars] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedCars, setSelectedCars] = useState(new Set());
  const [brandStats, setBrandStats] = useState({});
  const pageSize = 10;

  useEffect(() => {
    async function fetchCars() {
      try {
        const res = await fetch("/api/admin/cars");
        if (!res.ok) throw new Error("Failed to fetch cars");
        const data = await res.json();
        setCars(data.cars || []);

        // Calculate brand statistics
        const stats = {};
        (data.cars || []).forEach((car) => {
          const brand = car.make || "Unknown";
          if (!stats[brand]) {
            stats[brand] = { total: 0, available: 0, stock: 0 };
          }
          stats[brand].total += 1;
          stats[brand].stock += car.stockQuantity || 0;
          if (car.status === "AVAILABLE") {
            stats[brand].available += 1;
          }
        });
        setBrandStats(stats);
      } catch (e) {
        setCars([]);
        setBrandStats({});
      } finally {
        setLoading(false);
      }
    }
    fetchCars();
  }, []);

  useEffect(() => {
    setFilteredCars(
      cars.filter(
        (car) =>
          car.make?.toLowerCase().includes(search.toLowerCase()) ||
          car.model?.toLowerCase().includes(search.toLowerCase()) ||
          car.status?.toLowerCase().includes(search.toLowerCase())
      )
    );
    setPage(1);
  }, [search, cars]);

  const paginatedCars = filteredCars.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalPages = Math.max(1, Math.ceil(filteredCars.length / pageSize));

  const recalculateBrandStats = (updatedCars) => {
    const stats = {};
    updatedCars.forEach((car) => {
      const brand = car.make || "Unknown";
      if (!stats[brand]) {
        stats[brand] = { total: 0, available: 0, stock: 0 };
      }
      stats[brand].total += 1;
      stats[brand].stock += car.stockQuantity || 0;
      if (car.status === "AVAILABLE") {
        stats[brand].available += 1;
      }
    });
    setBrandStats(stats);
  };

  const handleStatusChange = async (carId, newStatus) => {
    try {
      const res = await fetch("/api/admin/cars", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: carId, status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update car status");
      const data = await res.json();
      const updatedCars = cars.map((car) =>
        car.id === carId ? { ...car, status: newStatus } : car
      );
      setCars(updatedCars);
      recalculateBrandStats(updatedCars);
    } catch (e) {
      alert("Error updating car status");
    }
  };

  const handleDelete = async (carId) => {
    const carToDelete = cars.find((car) => car.id === carId);
    try {
      const res = await fetch("/api/admin/cars", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: carId }),
      });
      if (!res.ok) throw new Error("Failed to delete car");
      const updatedCars = cars.filter((car) => car.id !== carId);
      setCars(updatedCars);
      recalculateBrandStats(updatedCars);
      setSelectedCars((prev) => {
        const newSet = new Set(prev);
        newSet.delete(carId);
        return newSet;
      });
      toast.success("Car deleted", {
        action: {
          label: "Undo",
          onClick: async () => {
            try {
              // Re-create the car (minimal fields, you can expand as needed)
              const res = await fetch("/api/admin/cars", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  make: carToDelete.make,
                  model: carToDelete.model,
                  year: carToDelete.year,
                  price: carToDelete.price,
                  mileage: carToDelete.mileage,
                  color: carToDelete.color,
                  fuelType: carToDelete.fuelType,
                  transmission: carToDelete.transmission,
                  bodyType: carToDelete.bodyType,
                  seats: carToDelete.seats,
                  description: carToDelete.description,
                  status: carToDelete.status,
                  featured: carToDelete.featured,
                  images: carToDelete.images,
                }),
              });
              if (!res.ok) throw new Error("Failed to restore car");
              const data = await res.json();
              const restoredCars = [data.car, ...cars];
              setCars(restoredCars);
              recalculateBrandStats(restoredCars);
              toast.success("Car restored");
            } catch {
              toast.error("Failed to restore car");
            }
          },
        },
      });
    } catch (e) {
      toast.error("Error deleting car");
    }
  };

  const handleFeaturedToggle = async (carId, featured) => {
    try {
      const res = await fetch("/api/admin/cars", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: carId, featured }),
      });
      if (!res.ok) throw new Error("Failed to update car");
      setCars((prev) =>
        prev.map((car) => (car.id === carId ? { ...car, featured } : car))
      );
    } catch (e) {
      alert("Error updating featured status");
    }
  };

  // Bulk action handlers
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedCars(new Set(paginatedCars.map((car) => car.id)));
    } else {
      setSelectedCars(new Set());
    }
  };

  const handleSelectCar = (carId, checked) => {
    setSelectedCars((prev) => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(carId);
      } else {
        newSet.delete(carId);
      }
      return newSet;
    });
  };

  const handleBulkDelete = async () => {
    if (selectedCars.size === 0) return;

    if (
      !confirm(`Are you sure you want to delete ${selectedCars.size} car(s)?`)
    )
      return;

    try {
      const deletePromises = Array.from(selectedCars).map((carId) =>
        fetch("/api/admin/cars", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: carId }),
        })
      );

      await Promise.all(deletePromises);
      const updatedCars = cars.filter((car) => !selectedCars.has(car.id));
      setCars(updatedCars);
      recalculateBrandStats(updatedCars);
      setSelectedCars(new Set());
      toast.success(`${selectedCars.size} car(s) deleted successfully`);
    } catch (e) {
      toast.error("Error deleting cars");
    }
  };

  const handleBulkStatusChange = async (newStatus) => {
    if (selectedCars.size === 0) return;

    try {
      const updatePromises = Array.from(selectedCars).map((carId) =>
        fetch("/api/admin/cars", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: carId, status: newStatus }),
        })
      );

      await Promise.all(updatePromises);
      const updatedCars = cars.map((car) =>
        selectedCars.has(car.id) ? { ...car, status: newStatus } : car
      );
      setCars(updatedCars);
      recalculateBrandStats(updatedCars);
      setSelectedCars(new Set());
      toast.success(
        `${selectedCars.size} car(s) status updated to ${newStatus}`
      );
    } catch (e) {
      toast.error("Error updating car status");
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-neutral-50 via-gray-50 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 py-6">
      <div className="w-full mx-auto px-4 md:px-8 max-w-7xl">
        {/* Brand Inventory Summary */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-4 flex items-center gap-2">
            <BarChart3 size={24} />
            Inventory Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {Object.entries(brandStats).map(([brand, stats]) => (
              <Card
                key={brand}
                className="bg-white/90 dark:bg-neutral-800/90 border-neutral-200 dark:border-neutral-700 shadow-sm"
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-2">
                      <Car size={16} />
                      {brand}
                    </h3>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {stats.total} total
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600 dark:text-green-400">
                        Available:
                      </span>
                      <span className="font-medium">{stats.available}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-600 dark:text-neutral-400">
                        Stock:
                      </span>
                      <span className="font-medium">{stats.stock}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        {/* Search and Actions Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center flex-1">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search cars by make, model, or status..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-neutral-500 focus:border-transparent shadow-sm"
                autoComplete="off"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="2" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-3.5-3.5"
                  />
                </svg>
              </span>
            </div>

            {/* Bulk Actions */}
            {selectedCars.size > 0 && (
              <div className="flex gap-2 items-center">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {selectedCars.size} selected
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkStatusChange("AVAILABLE")}
                  className="text-green-600 border-green-300 hover:bg-green-50"
                >
                  Mark Available
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkStatusChange("UNAVAILABLE")}
                  className="text-yellow-600 border-yellow-300 hover:bg-yellow-50"
                >
                  Mark Unavailable
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleBulkDelete}
                >
                  <Trash2 size={16} className="mr-1" />
                  Delete
                </Button>
              </div>
            )}
          </div>

          <Button
            asChild
            className="bg-neutral-800 hover:bg-neutral-700 text-white px-6 py-3 rounded-lg font-medium shadow-sm transition-colors"
          >
            <a href="/admin/cars/add" className="flex items-center gap-2">
              <Plus size={20} />
              Add Car
            </a>
          </Button>
        </div>
        {/* Cars Table */}
        <Card className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-700">
                  <tr>
                    <th className="px-4 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={
                          selectedCars.size === paginatedCars.length &&
                          paginatedCars.length > 0
                        }
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="rounded border-neutral-300 text-neutral-600 focus:ring-neutral-500"
                      />
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Image
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Vehicle
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Price
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Stock
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Status
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Featured
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
                  {loading ? (
                    [...Array(pageSize)].map((_, i) => (
                      <tr
                        key={i}
                        className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
                      >
                        <td className="px-4 py-4">
                          <Skeleton className="h-4 w-4 rounded" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-12 w-16 rounded-lg" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-4 w-32 rounded" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-4 w-20 rounded" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-6 w-12 rounded-full" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-6 w-20 rounded-full" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-4 w-4 rounded" />
                        </td>
                        <td className="px-4 py-4">
                          <Skeleton className="h-8 w-24 rounded" />
                        </td>
                      </tr>
                    ))
                  ) : paginatedCars.length > 0 ? (
                    paginatedCars.map((car) => (
                      <tr
                        key={car.id}
                        className={`hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors ${
                          selectedCars.has(car.id)
                            ? "bg-neutral-100 dark:bg-neutral-800"
                            : ""
                        }`}
                      >
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={selectedCars.has(car.id)}
                            onChange={(e) =>
                              handleSelectCar(car.id, e.target.checked)
                            }
                            className="rounded border-neutral-300 text-neutral-600 focus:ring-neutral-500"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <CarImage
                            src={
                              car.images && car.images.length > 0
                                ? car.images[0]
                                : undefined
                            }
                            alt="Car"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="space-y-1">
                            <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                              {car.make} {car.model}
                            </div>
                            <div className="text-sm text-neutral-500 dark:text-neutral-400">
                              {car.year} • {car.color}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                            ₦{Number(car.price).toLocaleString()}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              (car.stockQuantity || 0) === 0
                                ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                : (car.stockQuantity || 0) < 3
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                                  : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                            }`}
                          >
                            <Package size={12} className="mr-1" />
                            {car.stockQuantity || 0}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={car.status}
                            onChange={(e) =>
                              handleStatusChange(car.id, e.target.value)
                            }
                            className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${
                              car.status === "AVAILABLE"
                                ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : car.status === "UNAVAILABLE"
                                  ? "bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-300"
                                  : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                            }`}
                          >
                            <option value="AVAILABLE">Available</option>
                            <option value="UNAVAILABLE">Unavailable</option>
                            <option value="SOLD">Sold</option>
                          </select>
                        </td>
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={car.featured}
                            onChange={(e) =>
                              handleFeaturedToggle(car.id, e.target.checked)
                            }
                            className="rounded border-neutral-300 text-neutral-600 focus:ring-neutral-500"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <Button
                              asChild
                              size="sm"
                              variant="outline"
                              className="h-8 px-3 text-xs"
                            >
                              <a
                                href={`/admin/cars/edit/${car.id}`}
                                className="flex items-center gap-1"
                              >
                                <Edit size={14} />
                                Edit
                              </a>
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              className="h-8 px-3 text-xs"
                              onClick={() => handleDelete(car.id)}
                            >
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        className="px-4 py-8 text-center text-neutral-500 dark:text-neutral-400"
                        colSpan={8}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Car
                            size={48}
                            className="text-neutral-300 dark:text-neutral-600"
                          />
                          <p className="text-lg font-medium">No cars found</p>
                          <p className="text-sm">
                            Try adjusting your search criteria
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 p-4 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700">
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Showing {(page - 1) * pageSize + 1} to{" "}
              {Math.min(page * pageSize, filteredCars.length)} of{" "}
              {filteredCars.length} cars
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5"
              >
                Previous
              </Button>
              <span className="px-3 py-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

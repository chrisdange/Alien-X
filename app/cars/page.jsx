"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CarCard } from "./car-card";
import { useUser } from "@clerk/nextjs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Star,
  Grid3X3,
  List,
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Search,
  MapPin,
  Calendar,
  Fuel,
  Settings,
  Car,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function CarsPage() {
  const router = useRouter();
  const { user } = useUser();
  const searchParams = useSearchParams();
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    make: "all",
    model: "all",
    year: "all",
    bodyType: "all",
    fuelType: "all",
    transmission: "all",
    price: [0, 0],
    search: "",
  });
  const [filterOptions, setFilterOptions] = useState({
    makes: [],
    models: [],
    years: [],
    bodyTypes: [],
    fuelTypes: [],
    transmissions: [],
    minPrice: 0,
    maxPrice: 0,
  });
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("default");
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState({
    search: false,
    make: false,
    specs: false,
    price: false,
  });

  useEffect(() => {
    async function fetchCars() {
      try {
        const res = await fetch("/api/cars");
        const data = await res.json();
        setCars(data.cars || []);
        setFilterOptions({
          makes: data.filters.makes,
          models: data.filters.models,
          years: data.filters.years,
          bodyTypes: data.filters.bodyTypes,
          fuelTypes: data.filters.fuelTypes,
          transmissions: data.filters.transmissions,
          minPrice: data.filters.minPrice,
          maxPrice: data.filters.maxPrice,
        });
        setFilters((prev) => ({
          ...prev,
          price: [data.filters.minPrice, data.filters.maxPrice],
        }));
      } catch {
        setCars([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCars();
  }, []);

  useEffect(() => {
    // On mount, check for search params and set filters accordingly
    const location = searchParams.get("location") || "";
    const start = searchParams.get("start") || "";
    const end = searchParams.get("end") || "";
    const type = searchParams.get("type") || "all";
    // If any param is present, update filters
    if (location || start || end || (type && type !== "all")) {
      setFilters((prev) => ({
        ...prev,
        search: location,
        bodyType: type,
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    let result = cars.filter((car) => {
      const matchesMake = filters.make === "all" || car.make === filters.make;
      const matchesModel =
        filters.model === "all" || car.model === filters.model;
      const matchesYear =
        filters.year === "all" || car.year === Number(filters.year);
      const matchesBodyType =
        filters.bodyType === "all" || car.bodyType === filters.bodyType;
      const matchesFuelType =
        filters.fuelType === "all" || car.fuelType === filters.fuelType;
      const matchesTransmission =
        filters.transmission === "all" ||
        car.transmission === filters.transmission;
      const matchesPrice =
        Number(car.price) >= filters.price[0] &&
        Number(car.price) <= filters.price[1];
      const matchesSearch =
        !filters.search ||
        car.make.toLowerCase().includes(filters.search.toLowerCase()) ||
        car.model.toLowerCase().includes(filters.search.toLowerCase());
      return (
        matchesMake &&
        matchesModel &&
        matchesYear &&
        matchesBodyType &&
        matchesFuelType &&
        matchesTransmission &&
        matchesPrice &&
        matchesSearch
      );
    });
    setFilteredCars(result);
  }, [cars, filters]);

  // Enhanced filtering and sorting
  const sortedFilteredCars = useCallback(() => {
    let result = filteredCars.filter((car) =>
      showAvailableOnly ? car.status === "AVAILABLE" : true
    );
    if (sortBy === "price-asc")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "newest")
      result = [...result].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    if (sortBy === "popular")
      result = [...result].sort(
        (a, b) => (b.bookingsCount || 0) - (a.bookingsCount || 0)
      );
    return result;
  }, [filteredCars, showAvailableOnly, sortBy]);

  // Compare logic
  const handleCompareToggle = (id) => {
    setCompareIds((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
    );
  };

  const handleCompareNow = () => {
    setCompareOpen(true);
  };

  const handleCloseCompare = () => {
    setCompareOpen(false);
  };

  const toggleSection = (section) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      make: "all",
      model: "all",
      year: "all",
      bodyType: "all",
      fuelType: "all",
      transmission: "all",
      price: [filterOptions.minPrice, filterOptions.maxPrice],
      search: "",
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.make !== "all") count++;
    if (filters.model !== "all") count++;
    if (filters.year !== "all") count++;
    if (filters.bodyType !== "all") count++;
    if (filters.fuelType !== "all") count++;
    if (filters.transmission !== "all") count++;
    if (filters.search) count++;
    if (
      filters.price[0] !== filterOptions.minPrice ||
      filters.price[1] !== filterOptions.maxPrice
    )
      count++;
    return count;
  };

  const removeFilter = (filterType) => {
    if (filterType === "price") {
      setFilters((prev) => ({
        ...prev,
        price: [filterOptions.minPrice, filterOptions.maxPrice],
      }));
    } else if (filterType === "search") {
      setFilters((prev) => ({ ...prev, search: "" }));
    } else {
      setFilters((prev) => ({ ...prev, [filterType]: "all" }));
    }
  };

  return (
    <>
      {/* Enhanced Hero Section */}
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 border-b border-neutral-200 dark:border-neutral-800 theme-transition relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 dark:from-blue-500/10 dark:to-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 dark:from-purple-500/10 dark:to-pink-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container py-16 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Find Your Perfect Car
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto font-medium">
              Discover our extensive collection of premium vehicles. From luxury
              sedans to rugged SUVs, find the perfect car for your next
              adventure.
            </p>
          </div>

          {/* Enhanced Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="text-center p-4 bg-white/70 dark:bg-neutral-800/70 rounded-xl backdrop-blur-md shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-xl transition-all duration-300">
              <div className="text-2xl font-bold text-primary dark:text-blue-400">
                {cars.length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                Total Cars
              </div>
            </div>
            <div className="text-center p-4 bg-white/70 dark:bg-neutral-800/70 rounded-xl backdrop-blur-md shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-xl transition-all duration-300">
              <div className="text-2xl font-bold text-primary dark:text-blue-400">
                {filterOptions.makes.length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                Brands
              </div>
            </div>
            <div className="text-center p-4 bg-white/70 dark:bg-neutral-800/70 rounded-xl backdrop-blur-md shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-xl transition-all duration-300">
              <div className="text-2xl font-bold text-primary dark:text-blue-400">
                {
                  sortedFilteredCars().filter(
                    (car) => car.status === "AVAILABLE"
                  ).length
                }
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                Available
              </div>
            </div>
            <div className="text-center p-4 bg-white/70 dark:bg-neutral-800/70 rounded-xl backdrop-blur-md shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-xl transition-all duration-300">
              <div className="text-2xl font-bold text-primary dark:text-blue-400">
                24/7
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                Support
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 flex flex-col min-h-screen">
        {/* Breadcrumbs & Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-4 sm:mb-0">
            <span>Home</span>
            <span>/</span>
            <span className="text-neutral-900 dark:text-neutral-50 font-medium">
              All Cars
            </span>
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">
            Showing {sortedFilteredCars().length} of {cars.length} cars
          </div>
        </div>

        {/* Active Filters */}
        {getActiveFiltersCount() > 0 && (
          <div className="mb-6 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg border">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Active Filters ({getActiveFiltersCount()}):
              </span>
              {filters.search && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: "{filters.search}"
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("search")}
                  />
                </Badge>
              )}
              {filters.make !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Make: {filters.make}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("make")}
                  />
                </Badge>
              )}
              {filters.model !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Model: {filters.model}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("model")}
                  />
                </Badge>
              )}
              {filters.year !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Year: {filters.year}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("year")}
                  />
                </Badge>
              )}
              {(filters.price[0] !== filterOptions.minPrice ||
                filters.price[1] !== filterOptions.maxPrice) && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Price: ₦{filters.price[0].toLocaleString()} - ₦
                  {filters.price[1].toLocaleString()}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("price")}
                  />
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs"
              >
                Clear All
              </Button>
            </div>
          </div>
        )}

        <div className="flex flex-1 gap-8">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters{" "}
              {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
            </Button>
          </div>

          {/* Sidebar Filters */}
          <aside
            className={`w-full md:w-80 mb-8 md:mb-0 md:sticky top-24 h-fit bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg flex-shrink-0 transition-all duration-300 ${showFilters ? "block" : "hidden md:block"}`}
          >
            {/* Filter Header */}
            <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </h3>
                {getActiveFiltersCount() > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="text-xs"
                  >
                    Clear All
                  </Button>
                )}
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Search Section */}
              <div className="space-y-3">
                <button
                  onClick={() => toggleSection("search")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    Search
                  </Label>
                  {collapsedSections.search ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
                {!collapsedSections.search && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                    <Input
                      placeholder="Search by make or model..."
                      value={filters.search}
                      onChange={(e) =>
                        setFilters((f) => ({ ...f, search: e.target.value }))
                      }
                      className="pl-10"
                    />
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-800" />

              {/* Make & Model Section */}
              <div className="space-y-3">
                <button
                  onClick={() => toggleSection("make")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                    <Car className="h-4 w-4" />
                    Make & Model
                  </Label>
                  {collapsedSections.make ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
                {!collapsedSections.make && (
                  <div className="space-y-3">
                    <div>
                      <Label
                        htmlFor="make"
                        className="text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        Make
                      </Label>
                      <Select
                        value={filters.make}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, make: val }))
                        }
                      >
                        <SelectTrigger id="make">
                          <SelectValue placeholder="All Makes" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Makes</SelectItem>
                          {filterOptions.makes.map((make) => (
                            <SelectItem key={make} value={make}>
                              {make}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label
                        htmlFor="model"
                        className="text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        Model
                      </Label>
                      <Select
                        value={filters.model}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, model: val }))
                        }
                      >
                        <SelectTrigger id="model">
                          <SelectValue placeholder="All Models" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Models</SelectItem>
                          {filterOptions.models.map((model) => (
                            <SelectItem key={model} value={model}>
                              {model}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t border-neutral-200 dark:border-neutral-800" />

              {/* Specifications Section */}
              <div className="space-y-3">
                <button
                  onClick={() => toggleSection("specs")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Specifications
                  </Label>
                  {collapsedSections.specs ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
                {!collapsedSections.specs && (
                  <div className="space-y-3">
                    <div>
                      <Label
                        htmlFor="year"
                        className="text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        Year
                      </Label>
                      <Select
                        value={filters.year}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, year: val }))
                        }
                      >
                        <SelectTrigger id="year">
                          <SelectValue placeholder="All Years" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Years</SelectItem>
                          {filterOptions.years.map((year) => (
                            <SelectItem key={year} value={String(year)}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label
                        htmlFor="bodyType"
                        className="text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        Body Type
                      </Label>
                      <Select
                        value={filters.bodyType}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, bodyType: val }))
                        }
                      >
                        <SelectTrigger id="bodyType">
                          <SelectValue placeholder="All Body Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Body Types</SelectItem>
                          {filterOptions.bodyTypes.map((bodyType) => (
                            <SelectItem key={bodyType} value={bodyType}>
                              {bodyType}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label
                        htmlFor="fuelType"
                        className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1"
                      >
                        <Fuel className="h-3 w-3" />
                        Fuel Type
                      </Label>
                      <Select
                        value={filters.fuelType}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, fuelType: val }))
                        }
                      >
                        <SelectTrigger id="fuelType">
                          <SelectValue placeholder="All Fuel Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Fuel Types</SelectItem>
                          {filterOptions.fuelTypes.map((fuelType) => (
                            <SelectItem key={fuelType} value={fuelType}>
                              {fuelType}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label
                        htmlFor="transmission"
                        className="text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        Transmission
                      </Label>
                      <Select
                        value={filters.transmission}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, transmission: val }))
                        }
                      >
                        <SelectTrigger id="transmission">
                          <SelectValue placeholder="All Transmissions" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Transmissions</SelectItem>
                          {filterOptions.transmissions.map((trans) => (
                            <SelectItem key={trans} value={trans}>
                              {trans}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-800" />

              {/* Price Range Section */}
              <div className="space-y-3">
                <button
                  onClick={() => toggleSection("price")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Price Range
                  </Label>
                  {collapsedSections.price ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
                {!collapsedSections.price && (
                  <div className="space-y-4">
                    <div className="px-3">
                      <Slider
                        min={filterOptions.minPrice}
                        max={filterOptions.maxPrice}
                        step={10000}
                        value={filters.price}
                        onValueChange={(val) =>
                          setFilters((f) => ({ ...f, price: val }))
                        }
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                        <span>₦{filters.price[0].toLocaleString()}</span>
                        <span>₦{filters.price[1].toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Top Bar with View Toggle and Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 p-4 bg-white dark:bg-neutral-900 rounded-lg border shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-medium">View:</Label>
                  <div className="flex border rounded-lg p-1">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="px-3"
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="px-3"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="availableOnly"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="rounded"
                  />
                  <Label htmlFor="availableOnly" className="text-sm">
                    Available only
                  </Label>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor="sortBy" className="text-sm font-medium">
                  Sort by:
                </Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger id="sortBy" className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="price-asc">
                      Price (Low to High)
                    </SelectItem>
                    <SelectItem value="price-desc">
                      Price (High to Low)
                    </SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Compare Bar */}
            {compareIds.length > 0 && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {compareIds.length} car{compareIds.length > 1 ? "s" : ""}{" "}
                    selected for comparison
                  </span>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleCompareNow}
                      disabled={compareIds.length < 2}
                    >
                      Compare Now
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCompareIds([])}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Car Grid/List */}
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "flex flex-col gap-4"
              }
            >
              {loading ? (
                Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="h-48 w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              ) : sortedFilteredCars().length === 0 ? (
                <div className="col-span-full text-center py-16">
                  <div className="max-w-md mx-auto">
                    <div className="w-24 h-24 mx-auto mb-6 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center">
                      <Car className="w-12 h-12 text-neutral-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                      No cars found
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                      No cars match your current filters. Try adjusting your
                      search criteria.
                    </p>
                    <Button onClick={clearAllFilters} variant="outline">
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              ) : (
                sortedFilteredCars().map((car) => (
                  <div key={car.id} className="group">
                    <CarCard car={car} user={user} />
                    {/* Compare Checkbox */}
                    <div className="flex items-center justify-between mt-3 px-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={compareIds.includes(car.id)}
                          onChange={() => handleCompareToggle(car.id)}
                          id={`compare-${car.id}`}
                          className="rounded"
                        />
                        <Label
                          htmlFor={`compare-${car.id}`}
                          className="text-sm text-neutral-600 dark:text-neutral-400"
                        >
                          Compare
                        </Label>
                      </div>
                      {car.featured && (
                        <Badge variant="secondary" className="text-xs">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Compare Modal */}
      <Dialog open={compareOpen} onOpenChange={setCompareOpen}>
        <DialogContent className="max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Compare Cars
            </DialogTitle>
            <DialogDescription>
              Side-by-side comparison of your selected vehicles
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-x-auto">
            <div className="flex gap-6 min-w-[700px] pb-4">
              {compareIds.map((id) => {
                const car = cars.find((c) => c.id === id);
                if (!car) return null;
                return (
                  <div
                    key={car.id}
                    className="flex flex-col border rounded-xl p-6 bg-white dark:bg-neutral-900 shadow-lg w-80 min-w-[300px]"
                  >
                    <div className="w-full h-48 relative mb-4 rounded-lg overflow-hidden">
                      <Image
                        src={
                          car.images && car.images.length > 0
                            ? car.images[0]
                            : "/placeholder.svg"
                        }
                        alt={car.make + " " + car.model}
                        fill
                        className="object-cover"
                        unoptimized={true}
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="text-center">
                        <h3 className="font-bold text-xl text-neutral-900 dark:text-neutral-50">
                          {car.make} {car.model}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                          {car.year} • {car.bodyType}
                        </p>
                      </div>
                      <div className="text-center">
                        <span className="text-2xl font-bold text-primary">
                          ₦{Number(car.price).toLocaleString()}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-neutral-600 dark:text-neutral-400">
                            Fuel Type:
                          </span>
                          <span className="font-medium">{car.fuelType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-600 dark:text-neutral-400">
                            Transmission:
                          </span>
                          <span className="font-medium">
                            {car.transmission}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-600 dark:text-neutral-400">
                            Status:
                          </span>
                          <Badge
                            variant={
                              car.status === "AVAILABLE"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {car.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-600 dark:text-neutral-400">
                            Bookings:
                          </span>
                          <span className="font-medium">
                            {car.bookingsCount || 0}
                          </span>
                        </div>
                      </div>
                      {car.featured && (
                        <Badge className="w-full justify-center">
                          <Star className="w-4 h-4 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <Button asChild className="w-full mt-4">
                        <Link href={`/cars/${car.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setCompareIds([]);
                setCompareOpen(false);
              }}
            >
              Clear & Close
            </Button>
            <DialogClose asChild>
              <Button>Close</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

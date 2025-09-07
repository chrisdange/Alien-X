"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditCarPage() {
  const router = useRouter();
  const params = useParams();
  const carId = params.id;
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCar() {
      setLoading(true);
      const res = await fetch(`/api/admin/cars?id=${carId}`);
      const data = await res.json();
      if (data.car) setForm(data.car);
      setLoading(false);
    }
    fetchCar();
  }, [carId]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: checked }));
    } else if (type === "file") {
      setForm((f) => ({ ...f, image: files[0] }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  // Location logic removed

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "image" && !value) return;
        formData.append(key, value);
      });
      formData.append("id", carId);
      const res = await fetch("/api/admin/cars", {
        method: "PATCH",
        body: formData,
      });
      if (!res.ok) {
        let msg = "Failed to update car";
        try {
          const data = await res.json();
          msg = data?.error || msg;
        } catch {}
        throw new Error(msg);
      }
      router.push("/admin/cars");
    } catch (e) {
      setError(e.message || "Error updating car");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <div className="p-8">Loading...</div>;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50/80 via-gray-50/60 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 py-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(156,163,175,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(156,163,175,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(107,114,128,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(107,114,128,0.05),transparent_50%)]"></div>

      {/* Decorative blurred car image background */}
      <img
        src="/cars/1751333461530_2.webp"
        alt="Car background"
        className="pointer-events-none select-none absolute opacity-5 blur-3xl scale-150 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ zIndex: 0 }}
      />
      <div className="w-full max-w-4xl shadow-2xl border-0 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl ring-1 ring-neutral-200/20 dark:ring-neutral-800/50 z-10">
        <div className="p-8 md:p-12">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-2xl mb-6 shadow-lg">
              <svg
                width="28"
                height="28"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="text-white"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-700 to-gray-700 dark:from-neutral-300 dark:to-gray-300 bg-clip-text text-transparent">
              Edit Car
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Update the car details below to modify your inventory
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="space-y-8"
            autoComplete="off"
          >
            {/* Basic Information Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Make */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 7h18M6 7V5a2 2 0 012-2h8a2 2 0 012 2v2m-2 10a2 2 0 01-2 2h-4a2 2 0 01-2-2V7h8v10z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="make"
                    placeholder="Make (e.g. Toyota)"
                    value={form.make}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
                {/* Model */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 17v-5a2 2 0 012-2h12a2 2 0 012 2v5M4 17h16M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="model"
                    placeholder="Model (e.g. Camry)"
                    value={form.model}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
                {/* Year */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  <input
                    type="number"
                    name="year"
                    placeholder="Year (e.g. 2022)"
                    value={form.year}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Pricing & Availability Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                </div>
                Pricing & Availability
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                      />
                    </svg>
                  </span>
                  <input
                    type="number"
                    name="price"
                    placeholder="Price per day (₦)"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
                {/* Mileage */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </span>
                  <input
                    type="number"
                    name="mileage"
                    placeholder="Mileage (km)"
                    value={form.mileage}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Specifications Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Transmission */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </span>
                  <select
                    name="transmission"
                    value={form.transmission}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  >
                    <option value="">Select Transmission</option>
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                    <option value="CVT">CVT</option>
                  </select>
                </div>
                {/* Body Type */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                      />
                    </svg>
                  </span>
                  <select
                    name="bodyType"
                    value={form.bodyType}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  >
                    <option value="">Select Body Type</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Hatchback">Hatchback</option>
                    <option value="Coupe">Coupe</option>
                    <option value="Convertible">Convertible</option>
                    <option value="Wagon">Wagon</option>
                    <option value="Pickup">Pickup</option>
                    <option value="Van">Van</option>
                  </select>
                </div>
                {/* Seats */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </span>
                  <input
                    type="number"
                    name="seats"
                    placeholder="Number of seats (e.g. 5)"
                    value={form.seats}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
                {/* Fuel Type */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </span>
                  <select
                    name="fuelType"
                    value={form.fuelType}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  >
                    <option value="">Select Fuel Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>
                {/* Color */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3H5a2 2 0 00-2 2v12a4 4 0 004 4h2a2 2 0 002-2V5a2 2 0 00-2-2z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="color"
                    placeholder="Color (e.g. White)"
                    value={form.color}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  />
                </div>
              </div>
            </div>
            {/* Status & Features Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                Status & Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Status */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </span>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    required
                    className="input-modern pl-10"
                  >
                    <option value="AVAILABLE">Available</option>
                    <option value="RENTED">Rented</option>
                    <option value="MAINTENANCE">Maintenance</option>
                  </select>
                </div>
                {/* Featured */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="w-5 h-5 text-neutral-600 bg-neutral-100 border-neutral-300 rounded focus:ring-neutral-500 dark:focus:ring-neutral-600 dark:ring-offset-neutral-800 focus:ring-2 dark:bg-neutral-700 dark:border-neutral-600"
                  />
                  <label className="text-neutral-700 dark:text-neutral-300 font-medium">
                    Featured Car
                  </label>
                </div>
              </div>
            </div>
            {/* Description Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h7"
                    />
                  </svg>
                </div>
                Description
              </h3>
              <div className="relative">
                <span className="absolute left-3 top-4 text-neutral-500 dark:text-neutral-400">
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h7"
                    />
                  </svg>
                </span>
                <textarea
                  name="description"
                  placeholder="Describe the car's features, condition, and highlights..."
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="input-modern min-h-[120px] resize-none pl-10 pt-3"
                />
              </div>
            </div>
            {/* Car Image Section */}
            <div className="bg-neutral-50/50 dark:bg-neutral-800/30 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50">
              <h3 className="text-xl font-semibold mb-6 text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-neutral-600 to-gray-600 rounded-lg flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                Car Image
              </h3>
              {/* Current Image */}
              {form.images && form.images.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                    Current Image:
                  </p>
                  <img
                    src={form.images[0]}
                    alt="Current car"
                    className="w-full h-48 object-cover rounded-xl border border-neutral-200 dark:border-neutral-700"
                  />
                </div>
              )}
              {/* Upload New Image */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Upload New Image (optional)
                </label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="block w-full text-sm text-neutral-500 dark:text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-neutral-100 file:text-neutral-700 hover:file:bg-neutral-200 dark:file:bg-neutral-700 dark:file:text-neutral-300 dark:hover:file:bg-neutral-600 file:cursor-pointer cursor-pointer"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-center font-semibold bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-800">
                {error}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t border-neutral-200/50 dark:border-neutral-700/50">
              <button
                type="submit"
                disabled={saving}
                className="px-8 py-3 bg-gradient-to-r from-neutral-700 to-gray-700 text-white rounded-xl font-semibold hover:from-neutral-800 hover:to-gray-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                className="px-8 py-3 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-xl font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all"
                onClick={() => router.push("/admin/cars")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
      <style jsx global>{`
        .input-modern {
          @apply border border-neutral-300 dark:border-neutral-600 rounded-xl px-4 py-2 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-500 dark:focus:ring-neutral-400 shadow-sm transition-all placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-base font-medium;
        }
      `}</style>
    </div>
  );
}

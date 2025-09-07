import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function AdminAnalyticsChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch analytics");
        return res.json();
      })
      .then((json) => {
        // Map the API response to the format expected by the chart
        const chartData = json.bookingsPerMonth || [];
        const formattedData = chartData.map((item) => ({
          month: item.label,
          bookings: item.count,
        }));
        setData(formattedData);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="py-10 text-lg text-neutral-400 text-center">
        <div className="animate-pulse">Loading chart...</div>
      </div>
    );
  if (error)
    return (
      <div className="py-10 text-lg text-red-500 text-center">
        <div className="flex items-center justify-center gap-2">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {error}
        </div>
      </div>
    );
  if (!data.length)
    return (
      <div className="py-10 text-lg text-neutral-400 text-center">
        <div className="flex flex-col items-center gap-2">
          <svg
            className="w-8 h-8 text-neutral-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <div>No booking data available</div>
          <div className="text-sm text-neutral-500">
            Bookings will appear here once customers start making reservations
          </div>
        </div>
      </div>
    );

  // Calculate total bookings
  const totalBookings = data.reduce((sum, item) => sum + item.bookings, 0);
  const averageBookings =
    data.length > 0 ? Math.round(totalBookings / data.length) : 0;

  return (
    <div>
      {/* Summary Stats */}
      <div className="flex justify-between items-center mb-4 text-sm">
        <div className="flex gap-4">
          <div className="text-neutral-600 dark:text-neutral-400">
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {totalBookings}
            </span>{" "}
            total bookings
          </div>
          <div className="text-neutral-600 dark:text-neutral-400">
            <span className="font-semibold text-green-600 dark:text-green-400">
              {averageBookings}
            </span>{" "}
            avg/month
          </div>
        </div>
        <div className="text-xs text-neutral-500">Last 12 months</div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            className="opacity-30 dark:opacity-20"
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12 }}
            className="text-neutral-600 dark:text-neutral-400"
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12 }}
            className="text-neutral-600 dark:text-neutral-400"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
            labelStyle={{ color: "#374151", fontWeight: "600" }}
            itemStyle={{ color: "#6366f1", fontWeight: "500" }}
            formatter={(value, name) => [
              `${value} booking${value !== 1 ? "s" : ""}`,
              "Bookings",
            ]}
            labelFormatter={(label) => `Month: ${label}`}
          />
          <Line
            type="monotone"
            dataKey="bookings"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 4, fill: "#6366f1" }}
            activeDot={{ r: 6, fill: "#6366f1" }}
            className="drop-shadow-sm"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

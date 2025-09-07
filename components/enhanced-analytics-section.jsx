"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Filter,
} from "lucide-react";

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function EnhancedAnalyticsSection() {
  const [dateRange, setDateRange] = useState("7d");
  const [chartType, setChartType] = useState("line");
  const [selectedMetric, setSelectedMetric] = useState("bookings");
  const [analyticsData, setAnalyticsData] = useState([]);
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sample data - in real app this would come from API
  const sampleData = {
    "7d": [
      { period: "Mon", bookings: 12, revenue: 2400, users: 3 },
      { period: "Tue", bookings: 19, revenue: 3800, users: 5 },
      { period: "Wed", bookings: 15, revenue: 3000, users: 2 },
      { period: "Thu", bookings: 22, revenue: 4400, users: 7 },
      { period: "Fri", bookings: 28, revenue: 5600, users: 8 },
      { period: "Sat", bookings: 35, revenue: 7000, users: 12 },
      { period: "Sun", bookings: 25, revenue: 5000, users: 6 },
    ],
    "30d": [
      { period: "Week 1", bookings: 85, revenue: 17000, users: 25 },
      { period: "Week 2", bookings: 92, revenue: 18400, users: 28 },
      { period: "Week 3", bookings: 78, revenue: 15600, users: 22 },
      { period: "Week 4", bookings: 105, revenue: 21000, users: 35 },
    ],
    "90d": [
      { period: "Month 1", bookings: 320, revenue: 64000, users: 95 },
      { period: "Month 2", bookings: 285, revenue: 57000, users: 82 },
      { period: "Month 3", bookings: 360, revenue: 72000, users: 110 },
    ],
  };

  const pieData = [
    { name: "Sedan", value: 35, color: "#3b82f6" },
    { name: "SUV", value: 28, color: "#10b981" },
    { name: "Hatchback", value: 20, color: "#f59e0b" },
    { name: "Luxury", value: 12, color: "#ef4444" },
    { name: "Electric", value: 5, color: "#8b5cf6" },
  ];

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setAnalyticsData(sampleData[dateRange] || sampleData["7d"]);
      setComparisonData({
        current: 149,
        previous: 120,
        change: 24.2,
        trend: "up",
      });
      setLoading(false);
    }, 500);
  }, [dateRange]);

  const exportData = () => {
    const dataStr = JSON.stringify(analyticsData, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `analytics-${dateRange}-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const renderChart = () => {
    if (loading) {
      return (
        <div className="h-80 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    const commonProps = {
      data: analyticsData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case "area":
        return (
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart {...commonProps}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorBookings)"
              />
            </AreaChart>
          </ResponsiveContainer>
        );
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey={selectedMetric}
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );
      default:
        return (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey={selectedMetric}
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 6, fill: "#3b82f6" }}
                activeDot={{ r: 8, fill: "#3b82f6" }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Analytics Header with Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold rentify-gradient mb-2">
            Analytics & Insights
          </h2>
          {comparisonData && (
            <div className="flex items-center gap-2">
              <Badge
                className={`${comparisonData.trend === "up" ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300" : "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"} border-0 flex items-center gap-1`}
              >
                {comparisonData.trend === "up" ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {comparisonData.change}% vs previous period
              </Badge>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date Range Selector */}
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>

          {/* Metric Selector */}
          <Select value={selectedMetric} onValueChange={setSelectedMetric}>
            <SelectTrigger className="w-32">
              <Activity className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bookings">Bookings</SelectItem>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="users">Users</SelectItem>
            </SelectContent>
          </Select>

          {/* Chart Type Selector */}
          <Select value={chartType} onValueChange={setChartType}>
            <SelectTrigger className="w-28">
              <BarChart3 className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="line">Line</SelectItem>
              <SelectItem value="area">Area</SelectItem>
              <SelectItem value="bar">Bar</SelectItem>
            </SelectContent>
          </Select>

          {/* Export Button */}
          <Button onClick={exportData} variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                <BarChart3 className="h-5 w-5" />
                {selectedMetric.charAt(0).toUpperCase() +
                  selectedMetric.slice(1)}{" "}
                Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>{renderChart()}</CardContent>
          </Card>
        </div>

        {/* Enhanced Car Categories Chart */}
        <div>
          <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                <PieChartIcon className="h-5 w-5" />
                Car Categories Distribution
              </CardTitle>
              <CardDescription className="text-neutral-600 dark:text-neutral-400">
                Fleet composition by vehicle type
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col xl:flex-row items-start gap-8">
                {/* Enhanced Pie Chart */}
                <div className="flex-1 min-w-0">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        stroke="none"
                        paddingAngle={2}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value}%`, name]}
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                          border: "1px solid #e5e7eb",
                          borderRadius: "12px",
                          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                          fontSize: "14px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Enhanced Legend with Stats */}
                <div className="flex flex-col gap-4 min-w-[200px]">
                  <div className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Category Breakdown
                  </div>
                  {pieData.map((entry, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0 shadow-sm"
                          style={{ backgroundColor: entry.color }}
                        />
                        <div>
                          <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            {entry.name}
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400">
                            {Math.round((entry.value / 100) * 150)} vehicles
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                          {entry.value}%
                        </div>
                        <div className="w-16 h-1 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              backgroundColor: entry.color,
                              width: `${entry.value}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Summary Stats */}
                  <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200/50 dark:border-blue-800/50">
                    <div className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-1">
                      TOTAL FLEET
                    </div>
                    <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                      150
                    </div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">
                      Active vehicles
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Minus, Users, Car, Calendar, Star } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const iconMap = {
  users: Users,
  cars: Car,
  bookings: Calendar,
  featured: Star,
};

const colorMap = {
  users: {
    bg: "from-purple-500 to-purple-600",
    text: "text-purple-600",
    light: "bg-purple-50 dark:bg-purple-900/20",
    border: "border-purple-200 dark:border-purple-800",
  },
  cars: {
    bg: "from-blue-500 to-blue-600", 
    text: "text-blue-600",
    light: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
  },
  bookings: {
    bg: "from-green-500 to-green-600",
    text: "text-green-600", 
    light: "bg-green-50 dark:bg-green-900/20",
    border: "border-green-200 dark:border-green-800",
  },
  featured: {
    bg: "from-orange-500 to-orange-600",
    text: "text-orange-600",
    light: "bg-orange-50 dark:bg-orange-900/20", 
    border: "border-orange-200 dark:border-orange-800",
  },
};

export default function EnhancedStatsCard({ 
  title, 
  value, 
  type, 
  loading, 
  trend, 
  trendValue, 
  sparklineData = [],
  onClick 
}) {
  const Icon = iconMap[type] || Users;
  const colors = colorMap[type] || colorMap.users;
  
  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-4 h-4" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };
  
  const getTrendColor = () => {
    if (trend === "up") return "text-green-600 dark:text-green-400";
    if (trend === "down") return "text-red-600 dark:text-red-400";
    return "text-neutral-600 dark:text-neutral-400";
  };

  return (
    <Card 
      className={`group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 border-0 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ${colors.border} hover:ring-2 hover:ring-offset-2 hover:ring-offset-transparent`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-2xl bg-gradient-to-br ${colors.bg} shadow-lg group-hover:shadow-xl transition-shadow`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          {/* Trend Indicator */}
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${colors.light} ${colors.border} border`}>
            <span className={getTrendColor()}>
              {getTrendIcon()}
            </span>
            <span className={`text-sm font-semibold ${getTrendColor()}`}>
              {trendValue || "0"}%
            </span>
          </div>
        </div>
        
        <CardTitle className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-4">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Main Value */}
          <div className={`text-4xl font-bold ${colors.text} dark:text-white`}>
            {loading ? (
              <Skeleton className="h-10 w-20" />
            ) : (
              <span className="group-hover:scale-110 transition-transform inline-block">
                {value}
              </span>
            )}
          </div>
          
          {/* Mini Sparkline */}
          {sparklineData.length > 0 && (
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={colors.text.includes('purple') ? '#8b5cf6' : 
                           colors.text.includes('blue') ? '#3b82f6' :
                           colors.text.includes('green') ? '#10b981' : '#f59e0b'}
                    strokeWidth={2}
                    dot={false}
                    activeDot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {/* Additional Info */}
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span>vs last period</span>
            <span className="font-medium">Click for details</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

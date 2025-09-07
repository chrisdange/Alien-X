"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Car, 
  User, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Eye,
  Edit,
  MoreHorizontal
} from "lucide-react";
import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns";

const getActivityIcon = (type) => {
  switch (type) {
    case 'booking':
      return <Calendar className="w-4 h-4" />;
    case 'car':
      return <Car className="w-4 h-4" />;
    case 'user':
      return <User className="w-4 h-4" />;
    default:
      return <CheckCircle className="w-4 h-4" />;
  }
};

const getStatusBadge = (status) => {
  const statusConfig = {
    confirmed: { color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300", icon: CheckCircle },
    pending: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300", icon: Clock },
    cancelled: { color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300", icon: AlertCircle },
    active: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300", icon: CheckCircle },
  };
  
  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;
  const Icon = config.icon;
  
  return (
    <Badge className={`${config.color} border-0 flex items-center gap-1`}>
      <Icon className="w-3 h-3" />
      {status}
    </Badge>
  );
};

const formatActivityDate = (date) => {
  const activityDate = new Date(date);
  if (isToday(activityDate)) {
    return "Today";
  } else if (isYesterday(activityDate)) {
    return "Yesterday";
  } else {
    return format(activityDate, "MMM dd, yyyy");
  }
};

const groupActivitiesByDate = (activities) => {
  const grouped = {};
  
  activities.forEach(activity => {
    const dateKey = formatActivityDate(activity.createdAt || activity.date);
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(activity);
  });
  
  return grouped;
};

export default function EnhancedRecentActivity({ activities = [], loading = false }) {
  if (loading) {
    return (
      <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
            <Calendar className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-4 p-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const groupedActivities = groupActivitiesByDate(activities);

  return (
    <Card className="shadow-xl border-0 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
          <Calendar className="h-5 w-5" />
          Recent Activity
          <Badge className="ml-auto bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
            {activities.length} activities
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-96 overflow-y-auto">
          {Object.entries(groupedActivities).map(([date, dateActivities]) => (
            <div key={date} className="border-b border-neutral-100 dark:border-neutral-800 last:border-b-0">
              {/* Date Header */}
              <div className="sticky top-0 bg-neutral-50 dark:bg-neutral-800/50 px-6 py-2 border-b border-neutral-200 dark:border-neutral-700">
                <h4 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {date}
                </h4>
              </div>
              
              {/* Activities for this date */}
              <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {dateActivities.map((activity, index) => (
                  <div key={index} className="group p-6 hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Activity Icon */}
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                        {getActivityIcon(activity.type)}
                      </div>
                      
                      {/* Activity Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                              {activity.description || activity.message}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                {formatDistanceToNow(new Date(activity.createdAt || activity.date), { addSuffix: true })}
                              </span>
                              {activity.status && getStatusBadge(activity.status)}
                            </div>
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {activities.length === 0 && (
          <div className="p-8 text-center text-neutral-500 dark:text-neutral-400">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity to display</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

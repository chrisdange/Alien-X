"use client";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bell,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Info,
  AlertTriangle,
  Trash2,
  Mail,
  Archive,
} from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";

const notificationTypes = {
  info: {
    icon: Info,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  success: {
    icon: CheckCircle,
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/20",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-yellow-500",
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
  },
  error: {
    icon: AlertCircle,
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-900/20",
  },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    // Sample notifications - in real app this would come from API
    const sampleNotifications = [
      {
        id: 1,
        type: "info",
        title: "New booking received",
        message: "John Doe booked Toyota Camry for 3 days starting tomorrow",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        read: false,
        actionUrl: "/admin/bookings",
      },
      {
        id: 2,
        type: "success",
        title: "Payment confirmed",
        message:
          "Payment of $240 received for booking #1234. Customer: Sarah Johnson",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        read: false,
        actionUrl: "/admin/bookings/1234",
      },
      {
        id: 3,
        type: "warning",
        title: "Low stock alert",
        message:
          "Only 2 Honda Civic vehicles available. Consider restocking soon.",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        read: true,
        actionUrl: "/admin/cars",
      },
      {
        id: 4,
        type: "info",
        title: "New user registered",
        message:
          "Sarah Johnson created a new account and completed profile setup",
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        read: true,
        actionUrl: "/admin/users",
      },
      {
        id: 5,
        type: "error",
        title: "System maintenance scheduled",
        message:
          "Scheduled maintenance will begin in 2 hours. Duration: 30 minutes",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        read: false,
        actionUrl: "/admin/settings",
      },
      {
        id: 6,
        type: "success",
        title: "Backup completed",
        message:
          "Daily backup completed successfully. 1.2GB backed up to cloud storage",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        read: true,
        actionUrl: "/admin/settings",
      },
      {
        id: 7,
        type: "warning",
        title: "High demand alert",
        message:
          "BMW X5 has 5 pending bookings. Consider adding more inventory",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        read: false,
        actionUrl: "/admin/cars",
      },
      {
        id: 8,
        type: "info",
        title: "Monthly report ready",
        message:
          "Your monthly analytics report for November is ready for download",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        read: true,
        actionUrl: "/admin/reports",
      },
    ];

    setNotifications(sampleNotifications);
    setFilteredNotifications(sampleNotifications);
  }, []);

  useEffect(() => {
    let filtered = notifications;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (notification) =>
          notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          notification.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter(
        (notification) => notification.type === filterType
      );
    }

    // Filter by status
    if (filterStatus === "unread") {
      filtered = filtered.filter((notification) => !notification.read);
    } else if (filterStatus === "read") {
      filtered = filtered.filter((notification) => notification.read);
    }

    setFilteredNotifications(filtered);
  }, [notifications, searchTerm, filterType, filterStatus]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAsUnread = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: false } : notification
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
            <Bell className="w-8 h-8" />
            Notifications
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage your admin notifications and alerts
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="secondary">{unreadCount} unread</Badge>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark All Read
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Bell className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
              <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-2">
                No notifications found
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                {searchTerm || filterType !== "all" || filterStatus !== "all"
                  ? "Try adjusting your filters"
                  : "You're all caught up!"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const NotificationIcon = notificationTypes[notification.type].icon;
            return (
              <Card
                key={notification.id}
                className={`transition-all hover:shadow-md cursor-pointer ${
                  !notification.read
                    ? "ring-2 ring-blue-200 dark:ring-blue-800"
                    : ""
                }`}
                onClick={() => {
                  if (!notification.read) markAsRead(notification.id);
                  if (notification.actionUrl) {
                    window.location.href = notification.actionUrl;
                  }
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-full ${notificationTypes[notification.type].bg}`}
                    >
                      <NotificationIcon
                        className={`w-5 h-5 ${notificationTypes[notification.type].color}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3
                            className={`font-semibold ${!notification.read ? "text-neutral-900 dark:text-white" : "text-neutral-700 dark:text-neutral-300"}`}
                          >
                            {notification.title}
                          </h3>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-xs text-neutral-500">
                              {format(notification.timestamp, "MMM dd, yyyy")}{" "}
                              at {format(notification.timestamp, "HH:mm")}
                            </span>
                            <span className="text-xs text-neutral-500">
                              {formatDistanceToNow(notification.timestamp, {
                                addSuffix: true,
                              })}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}

                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                notification.read
                                  ? markAsUnread(notification.id)
                                  : markAsRead(notification.id);
                              }}
                              className="h-8 w-8 p-0"
                            >
                              {notification.read ? (
                                <Mail className="w-4 h-4" />
                              ) : (
                                <CheckCircle className="w-4 h-4" />
                              )}
                            </Button>

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

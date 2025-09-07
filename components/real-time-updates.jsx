"use client";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Bell,
  BellOff,
  Clock,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function RealTimeUpdates({ onDataRefresh }) {
  const [isConnected, setIsConnected] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30); // seconds
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [notifications, setNotifications] = useState([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const intervalRef = useRef(null);
  const wsRef = useRef(null);

  // Simulate WebSocket connection
  useEffect(() => {
    if (autoRefresh) {
      // Simulate WebSocket connection
      const connectWebSocket = () => {
        // In a real app, this would be: new WebSocket('ws://localhost:3005/admin-updates')
        setIsConnected(true);
        
        // Simulate receiving updates
        const simulateUpdates = () => {
          if (Math.random() > 0.7) { // 30% chance of update
            const updateTypes = [
              { type: 'booking', message: 'New booking received', severity: 'info' },
              { type: 'user', message: 'New user registered', severity: 'success' },
              { type: 'car', message: 'Car availability updated', severity: 'info' },
              { type: 'alert', message: 'Low stock alert', severity: 'warning' }
            ];
            
            const update = updateTypes[Math.floor(Math.random() * updateTypes.length)];
            addNotification(update);
            setLastUpdate(new Date());
            
            if (onDataRefresh) {
              onDataRefresh();
            }
          }
        };

        intervalRef.current = setInterval(simulateUpdates, refreshInterval * 1000);
      };

      connectWebSocket();
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setIsConnected(false);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoRefresh, refreshInterval, onDataRefresh]);

  const addNotification = (notification) => {
    if (!notificationsEnabled) return;
    
    const newNotification = {
      id: Date.now(),
      ...notification,
      timestamp: new Date()
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]); // Keep only 5 most recent
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);
  };

  const manualRefresh = () => {
    setLastUpdate(new Date());
    if (onDataRefresh) {
      onDataRefresh();
    }
    addNotification({
      type: 'refresh',
      message: 'Data refreshed manually',
      severity: 'success'
    });
  };

  const getNotificationIcon = (severity) => {
    switch (severity) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const intervalOptions = [
    { value: 10, label: "10 seconds" },
    { value: 30, label: "30 seconds" },
    { value: 60, label: "1 minute" },
    { value: 300, label: "5 minutes" }
  ];

  return (
    <div className="flex items-center gap-4">
      {/* Connection Status */}
      <div className="flex items-center gap-2">
        {isConnected ? (
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <Wifi className="w-4 h-4" />
            <span className="text-sm font-medium">Live</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <WifiOff className="w-4 h-4" />
            <span className="text-sm font-medium">Offline</span>
          </div>
        )}
      </div>

      {/* Last Update Time */}
      <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
        <Clock className="w-4 h-4" />
        <span className="text-sm">
          Updated {formatDistanceToNow(lastUpdate, { addSuffix: true })}
        </span>
      </div>

      {/* Auto-refresh Toggle */}
      <div className="flex items-center gap-2">
        <Switch
          checked={autoRefresh}
          onCheckedChange={setAutoRefresh}
          id="auto-refresh"
        />
        <label htmlFor="auto-refresh" className="text-sm font-medium">
          Auto-refresh
        </label>
      </div>

      {/* Refresh Interval Selector */}
      {autoRefresh && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Every {intervalOptions.find(opt => opt.value === refreshInterval)?.label}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {intervalOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => setRefreshInterval(option.value)}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {/* Manual Refresh Button */}
      <Button variant="outline" size="sm" onClick={manualRefresh}>
        <RefreshCw className="w-4 h-4 mr-2" />
        Refresh
      </Button>

      {/* Notifications Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setNotificationsEnabled(!notificationsEnabled)}
      >
        {notificationsEnabled ? (
          <Bell className="w-4 h-4 mr-2" />
        ) : (
          <BellOff className="w-4 h-4 mr-2" />
        )}
        Notifications
        {notifications.length > 0 && (
          <Badge className="ml-2 bg-red-500 text-white">
            {notifications.length}
          </Badge>
        )}
      </Button>

      {/* Notifications Display */}
      {notifications.length > 0 && (
        <div className="fixed top-20 right-6 z-50 space-y-2 max-w-sm">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg p-3 animate-in slide-in-from-right"
            >
              <div className="flex items-start gap-2">
                {getNotificationIcon(notification.severity)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {notification.message}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

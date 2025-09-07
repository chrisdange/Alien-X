// Real-time notification service for admin dashboard
class NotificationService {
  constructor() {
    this.listeners = new Set();
    this.isListening = false;
    this.pollingInterval = null;
    this.lastNotificationCheck = new Date();
  }

  // Subscribe to real-time events
  subscribe(callback) {
    this.listeners.add(callback);

    if (!this.isListening) {
      this.startListening();
    }

    return () => {
      this.listeners.delete(callback);
      if (this.listeners.size === 0) {
        this.stopListening();
      }
    };
  }

  // Start listening to database changes (using polling since we don't have real-time with Prisma)
  startListening() {
    this.isListening = true;

    // Start polling for new data every 5 seconds
    this.pollingInterval = setInterval(() => {
      this.checkForNewData();
    }, 5000);
  }

  // Check for new data since last check (using API calls)
  async checkForNewData() {
    try {
      // For now, we'll focus on fetching existing notifications
      // Real-time data checking will be handled by server-side webhooks
      const response = await fetch("/api/admin/notifications?limit=10");
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.notifications) {
          // Check for new notifications since last check
          const newNotifications = data.notifications.filter(
            (notification) =>
              new Date(notification.timestamp) > this.lastNotificationCheck
          );

          // Notify listeners of new notifications
          newNotifications.forEach((notification) => {
            this.notifyListeners(notification);
          });
        }
      }

      // Update last check time
      this.lastNotificationCheck = new Date();
    } catch (error) {
      console.error("Error checking for new data:", error);
    }
  }

  // Stop listening to database changes
  stopListening() {
    this.isListening = false;

    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
  }

  // Notify all listeners
  notifyListeners(notification) {
    this.listeners.forEach((callback) => {
      try {
        callback(notification);
      } catch (error) {
        console.error("Error in notification listener:", error);
      }
    });
  }

  // Get stored notifications via API
  async getStoredNotifications(limit = 50) {
    try {
      const response = await fetch(`/api/admin/notifications?limit=${limit}`);
      if (response.ok) {
        const data = await response.json();
        return data.success ? data.notifications : [];
      }
      return [];
    } catch (error) {
      console.error("Error fetching stored notifications:", error);
      return [];
    }
  }

  // Mark notification as read via API
  async markAsRead(notificationId) {
    try {
      const response = await fetch(
        `/api/admin/notifications/${notificationId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ read: true }),
        }
      );
      return response.ok;
    } catch (error) {
      console.error("Error marking notification as read:", error);
      return false;
    }
  }

  // Delete notification via API
  async deleteNotification(notificationId) {
    try {
      const response = await fetch(
        `/api/admin/notifications/${notificationId}`,
        {
          method: "DELETE",
        }
      );
      return response.ok;
    } catch (error) {
      console.error("Error deleting notification:", error);
      return false;
    }
  }
}

// Export singleton instance
export const notificationService = new NotificationService();

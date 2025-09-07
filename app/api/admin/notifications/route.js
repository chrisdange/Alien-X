import { NextResponse } from "next/server";

// Sample notifications for demo purposes
const sampleNotifications = [
  {
    id: "notif_1",
    type: "info",
    title: "New booking received",
    message: "John Doe booked Toyota Camry for 3 days",
    actionUrl: "/admin/bookings",
    metadata: { bookingId: "booking_123" },
    read: false,
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: "notif_2",
    type: "success",
    title: "Payment confirmed",
    message: "Payment of $240 received for booking #1234",
    actionUrl: "/admin/bookings",
    metadata: { paymentId: "pay_456" },
    read: false,
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: "notif_3",
    type: "warning",
    title: "Low stock alert",
    message: "Only 2 Honda Civic vehicles available",
    actionUrl: "/admin/cars",
    metadata: { carModel: "Honda Civic" },
    read: true,
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
];

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "10");

    // Return sample notifications for demo
    const notifications = sampleNotifications.slice(0, limit);

    return NextResponse.json({
      success: true,
      notifications,
      count: notifications.length,
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json(
      { error: "Failed to fetch notifications", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { action, notificationId } = await request.json();

    if (action === "markAsRead" && notificationId) {
      const { error } = await supabase
        .from("admin_notifications")
        .update({ read: true, updated_at: new Date().toISOString() })
        .eq("id", notificationId);

      if (error) {
        console.error("Error marking notification as read:", error);
        return NextResponse.json(
          { error: "Failed to mark notification as read" },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Notification marked as read",
      });
    }

    if (action === "delete" && notificationId) {
      const { error } = await supabase
        .from("admin_notifications")
        .delete()
        .eq("id", notificationId);

      if (error) {
        console.error("Error deleting notification:", error);
        return NextResponse.json(
          { error: "Failed to delete notification" },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Notification deleted",
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error processing notification action:", error);
    return NextResponse.json(
      { error: "Failed to process action", details: error.message },
      { status: 500 }
    );
  }
}

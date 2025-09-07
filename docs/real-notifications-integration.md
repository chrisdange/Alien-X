# Real Notifications Integration Guide

Your admin dashboard now has a complete real-time notification system that connects to actual events from your rental platform. Here's how to integrate it with your existing code:

## 🚀 Quick Start

### 1. Database Setup

Run the migration to create the notifications table:

```sql
-- Run this in your Supabase SQL editor or migration tool
-- File: supabase/migrations/20241211_admin_notifications.sql
```

### 2. Test the System

Create real notifications by triggering actual events in your system (bookings, payments, etc.) or use the webhook API directly.

## 🔗 Integration Methods

### Method 1: Direct Database Integration (Recommended)

The notification service automatically listens to changes in your existing tables:

```javascript
// When a new booking is created in your booking form:
const { data: booking } = await supabase.from("bookings").insert({
  user_id: userId,
  car_id: carId,
  start_date: startDate,
  end_date: endDate,
  // ... other booking data
});

// The notification service will automatically detect this and create a notification!
```

### Method 2: Webhook Integration

Call the webhook endpoint from your existing code:

```javascript
// In your booking creation code:
async function createBooking(bookingData) {
  // Create the booking
  const booking = await createBookingInDatabase(bookingData);

  // Trigger notification
  await fetch("/api/admin/webhook", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "booking.created",
      data: {
        id: booking.id,
        customerName: booking.customerName,
        carMake: booking.car.make,
        carModel: booking.car.model,
        days: booking.days,
      },
    }),
  });
}
```

### Method 3: Direct Service Integration

Import and use the notification service directly:

```javascript
import { notificationService } from "@/lib/notification-service";

// In your booking creation code:
async function createBooking(bookingData) {
  const booking = await createBookingInDatabase(bookingData);

  // This will automatically create and broadcast the notification
  // No need to call anything - the service listens to database changes!
}
```

## 📋 Supported Events

### Automatic Events (Database Triggers)

These events are automatically detected when data changes in your database:

1. **New Bookings** - Triggers when a row is inserted into `bookings` table
2. **Booking Status Changes** - Triggers when booking status is updated
3. **New Users** - Triggers when a row is inserted into `users` table
4. **Car Inventory Changes** - Triggers when car availability is updated
5. **New Payments** - Triggers when a row is inserted into `payments` table

### Manual Events (Webhook)

For events that don't directly correspond to database changes:

```javascript
// Low inventory alert
fetch("/api/admin/webhook", {
  method: "POST",
  body: JSON.stringify({
    event: "inventory.low",
    data: {
      carId: "car_123",
      make: "Honda",
      model: "Civic",
      availableCount: 2,
    },
  }),
});

// Maintenance required
fetch("/api/admin/webhook", {
  method: "POST",
  body: JSON.stringify({
    event: "maintenance.required",
    data: {
      carId: "car_123",
      make: "Honda",
      model: "Civic",
      type: "oil_change",
    },
  }),
});
```

## 🔧 Integration Points

### 1. Booking Form (`app/book/[id]/page.js`)

Add this after successful booking creation:

```javascript
// After booking is created successfully
if (bookingResult.success) {
  // Your existing success logic...
  // The notification will be automatically created by the database trigger!
  // No additional code needed if you're inserting into the bookings table
}
```

### 2. User Registration

If you have custom user registration (beyond Clerk):

```javascript
// After user registration
const newUser = await createUser(userData);

// Webhook approach:
await fetch("/api/admin/webhook", {
  method: "POST",
  body: JSON.stringify({
    event: "user.registered",
    data: { id: newUser.id, name: newUser.name, email: newUser.email },
  }),
});
```

### 3. Payment Processing

In your payment success handler:

```javascript
// After payment is processed
const payment = await processPayment(paymentData);

// Webhook approach:
await fetch("/api/admin/webhook", {
  method: "POST",
  body: JSON.stringify({
    event: "payment.received",
    data: {
      id: payment.id,
      bookingId: payment.bookingId,
      amount: payment.amount,
    },
  }),
});
```

## 🎯 Features Included

### Real-time Notifications

- ✅ Live updates without page refresh
- ✅ Browser notifications (with permission)
- ✅ Unread count badges
- ✅ Click to navigate to relevant pages

### Notification Management

- ✅ Mark as read/unread
- ✅ Delete individual notifications
- ✅ Mark all as read
- ✅ Full notifications page with search and filtering

### Persistence

- ✅ Notifications stored in database
- ✅ Survive page refreshes and browser restarts
- ✅ Automatic cleanup of old notifications

### Admin Features

- ✅ Real-time dashboard updates
- ✅ Mobile responsive design
- ✅ Webhook integration for real events

## 🚀 Next Steps

1. **Run the database migration** to create the notifications table
2. **Test the system** by creating real bookings or using the webhook API
3. **Choose your integration method** (database triggers are recommended)
4. **Add webhook calls** to your existing booking/payment/user flows
5. **Customize notification messages** in the notification service

## 🔍 Monitoring

Check the browser console for any errors. The notification service includes comprehensive error handling and logging.

## 🎨 Customization

You can customize notification types, messages, and styling by modifying:

- `lib/notification-service.js` - Core notification logic
- `components/admin-notifications.jsx` - UI components
- `app/api/admin/webhook/route.js` - Webhook event handling

Your real-time notification system is now ready to use! 🎉

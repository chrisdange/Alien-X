import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  try {
    const { event, data } = await request.json();

    let notification = null;

    switch (event) {
      case 'booking.created':
        notification = {
          id: `booking_${data.id}_${Date.now()}`,
          type: 'info',
          title: 'New booking received',
          message: `${data.customerName || 'Customer'} booked ${data.carMake} ${data.carModel} for ${data.days} days`,
          action_url: '/admin/bookings',
          metadata: {
            bookingId: data.id,
            customerId: data.customerId,
            carId: data.carId
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      case 'payment.received':
        notification = {
          id: `payment_${data.id}_${Date.now()}`,
          type: 'success',
          title: 'Payment received',
          message: `Payment of $${data.amount} received for booking #${data.bookingId}`,
          action_url: '/admin/bookings',
          metadata: {
            paymentId: data.id,
            bookingId: data.bookingId,
            amount: data.amount
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      case 'user.registered':
        notification = {
          id: `user_${data.id}_${Date.now()}`,
          type: 'info',
          title: 'New user registered',
          message: `${data.name || data.email} created a new account`,
          action_url: '/admin/users',
          metadata: {
            userId: data.id
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      case 'inventory.low':
        notification = {
          id: `inventory_${data.carId}_${Date.now()}`,
          type: 'warning',
          title: 'Low inventory alert',
          message: `Only ${data.availableCount} ${data.make} ${data.model} vehicles available`,
          action_url: '/admin/cars',
          metadata: {
            carId: data.carId,
            availableCount: data.availableCount
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      case 'booking.cancelled':
        notification = {
          id: `cancelled_${data.id}_${Date.now()}`,
          type: 'warning',
          title: 'Booking cancelled',
          message: `Booking #${data.id} for ${data.carMake} ${data.carModel} has been cancelled`,
          action_url: '/admin/bookings',
          metadata: {
            bookingId: data.id
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      case 'maintenance.required':
        notification = {
          id: `maintenance_${data.carId}_${Date.now()}`,
          type: 'error',
          title: 'Maintenance required',
          message: `${data.make} ${data.model} (ID: ${data.carId}) requires maintenance`,
          action_url: '/admin/cars',
          metadata: {
            carId: data.carId,
            maintenanceType: data.type
          },
          read: false,
          created_at: new Date().toISOString()
        };
        break;

      default:
        return NextResponse.json({ error: 'Unknown event type' }, { status: 400 });
    }

    if (notification) {
      // Insert into database (this will trigger the real-time listener)
      const { data: insertedNotification, error } = await supabase
        .from('admin_notifications')
        .insert(notification)
        .select()
        .single();

      if (error) {
        console.error('Error creating notification:', error);
        return NextResponse.json({ error: 'Failed to create notification' }, { status: 500 });
      }

      return NextResponse.json({ 
        success: true, 
        notification: insertedNotification,
        message: 'Notification created successfully' 
      });
    }

    return NextResponse.json({ error: 'No notification created' }, { status: 400 });

  } catch (error) {
    console.error('Error in webhook endpoint:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

/* 
Example webhook calls:

1. New Booking:
POST /api/admin/webhook
{
  "event": "booking.created",
  "data": {
    "id": "booking_123",
    "customerName": "John Doe",
    "customerId": "user_456",
    "carMake": "Toyota",
    "carModel": "Camry",
    "carId": "car_789",
    "days": 3
  }
}

2. Payment Received:
POST /api/admin/webhook
{
  "event": "payment.received",
  "data": {
    "id": "payment_123",
    "bookingId": "booking_456",
    "amount": 240
  }
}

3. New User:
POST /api/admin/webhook
{
  "event": "user.registered",
  "data": {
    "id": "user_123",
    "name": "Jane Smith",
    "email": "jane@example.com"
  }
}

4. Low Inventory:
POST /api/admin/webhook
{
  "event": "inventory.low",
  "data": {
    "carId": "car_123",
    "make": "Honda",
    "model": "Civic",
    "availableCount": 2
  }
}
*/

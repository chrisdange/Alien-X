import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const { read } = await request.json();

    const { error } = await supabase
      .from('admin_notifications')
      .update({ read, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating notification:', error);
      return NextResponse.json(
        { error: 'Failed to update notification' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Notification updated' });
  } catch (error) {
    console.error('Error processing notification update:', error);
    return NextResponse.json(
      { error: 'Failed to process update', details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const { error } = await supabase
      .from('admin_notifications')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting notification:', error);
      return NextResponse.json(
        { error: 'Failed to delete notification' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Notification deleted' });
  } catch (error) {
    console.error('Error processing notification deletion:', error);
    return NextResponse.json(
      { error: 'Failed to process deletion', details: error.message },
      { status: 500 }
    );
  }
}

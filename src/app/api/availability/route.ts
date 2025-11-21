import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Booking from '@/models/Booking';

// GET check availability for a specific date
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    const month = searchParams.get('month');
    const year = searchParams.get('year');

    // If checking specific date
    if (date) {
      const bookedSlots = await Booking.find({
        'event.date': new Date(date),
        status: { $in: ['pending', 'confirmed'] },
      }).select('event.time event.hours');

      // Available time slots
      const allSlots = [
        '09:00', '10:00', '11:00', '12:00', '13:00',
        '14:00', '15:00', '16:00', '17:00', '18:00',
      ];

      const availableSlots = allSlots.filter((slot) => {
        return !bookedSlots.some((booking) => booking.event.time === slot);
      });

      return NextResponse.json({
        success: true,
        data: {
          date,
          availableSlots,
          bookedSlots: bookedSlots.map((b) => b.event.time),
        },
      });
    }

    // If checking entire month
    if (month && year) {
      const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
      const endDate = new Date(parseInt(year), parseInt(month), 0);

      const bookings = await Booking.find({
        'event.date': { $gte: startDate, $lte: endDate },
        status: { $in: ['pending', 'confirmed'] },
      }).select('event.date event.time');

      // Group by date
      const bookedDates: Record<string, string[]> = {};
      bookings.forEach((booking) => {
        const dateKey = booking.event.date.toISOString().split('T')[0];
        if (!bookedDates[dateKey]) {
          bookedDates[dateKey] = [];
        }
        bookedDates[dateKey].push(booking.event.time);
      });

      return NextResponse.json({
        success: true,
        data: {
          month,
          year,
          bookedDates,
        },
      });
    }

    return NextResponse.json(
      { success: false, error: 'Please provide date or month/year parameters' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error checking availability:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to check availability' },
      { status: 500 }
    );
  }
}

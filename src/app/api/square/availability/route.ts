import { NextRequest, NextResponse } from 'next/server';
import { bookingsApi, BUSINESS_CONFIG } from '@/lib/square';

// GET available time slots from Square Appointments
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json(
        { success: false, error: 'Date parameter is required' },
        { status: 400 }
      );
    }

    // Parse the date and create search window
    const startDate = new Date(date);
    startDate.setHours(parseInt(BUSINESS_CONFIG.operatingHours.start.split(':')[0]), 0, 0, 0);

    const endDate = new Date(date);
    endDate.setHours(parseInt(BUSINESS_CONFIG.operatingHours.end.split(':')[0]), 0, 0, 0);

    // Search for available time slots using Square Bookings API
    const response = await bookingsApi.searchAvailability({
      query: {
        filter: {
          startAtRange: {
            startAt: startDate.toISOString(),
            endAt: endDate.toISOString(),
          },
          locationId: BUSINESS_CONFIG.locationId,
        },
      },
    });

    if (response.errors) {
      console.error('Square API errors:', response.errors);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch availability' },
        { status: 500 }
      );
    }

    // Process available slots
    const availabilities = response.availabilities || [];

    // Filter slots based on our operating hours
    const validSlots = availabilities
      .filter((slot) => {
        if (!slot.startAt) return false;
        const slotTime = new Date(slot.startAt);
        const hour = slotTime.getHours();
        return hour >= 10 && hour <= 21;
      })
      .map((slot) => ({
        startAt: slot.startAt,
        appointmentSegments: slot.appointmentSegments,
        locationId: slot.locationId,
      }));

    return NextResponse.json({
      success: true,
      data: {
        date,
        availableSlots: validSlots,
        operatingHours: BUSINESS_CONFIG.operatingHours,
        bufferMinutes: BUSINESS_CONFIG.bufferMinutes,
      },
    });
  } catch (error) {
    console.error('Error fetching Square availability:', error);

    // If Square is not configured, fall back to basic availability
    return NextResponse.json({
      success: true,
      data: {
        date: request.nextUrl.searchParams.get('date'),
        availableSlots: generateFallbackSlots(request.nextUrl.searchParams.get('date') || ''),
        operatingHours: BUSINESS_CONFIG.operatingHours,
        bufferMinutes: BUSINESS_CONFIG.bufferMinutes,
        note: 'Using fallback availability (Square not configured)',
      },
    });
  }
}

// Generate fallback time slots when Square is not configured
function generateFallbackSlots(dateString: string) {
  const slots = [];
  const date = new Date(dateString);

  // Generate slots from 10 AM to 9 PM
  for (let hour = 10; hour <= 21; hour++) {
    const slotDate = new Date(date);
    slotDate.setHours(hour, 0, 0, 0);

    slots.push({
      startAt: slotDate.toISOString(),
      time: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`,
    });
  }

  return slots;
}

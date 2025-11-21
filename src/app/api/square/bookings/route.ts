import { NextRequest, NextResponse } from 'next/server';
import { bookingsApi, customersApi, BUSINESS_CONFIG } from '@/lib/square';
import { randomUUID } from 'crypto';

// POST create a new booking in Square Appointments
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      customer,
      startAt,
      serviceVariationId,
      durationMinutes,
      note,
    } = body;

    // Validate required fields
    if (!customer || !startAt) {
      return NextResponse.json(
        { success: false, error: 'Customer and startAt are required' },
        { status: 400 }
      );
    }

    // First, create or find the customer in Square
    let customerId: string;

    try {
      // Search for existing customer by email
      const searchResponse = await customersApi.search({
        query: {
          filter: {
            emailAddress: {
              exact: customer.email,
            },
          },
        },
      });

      if (searchResponse.customers && searchResponse.customers.length > 0) {
        customerId = searchResponse.customers[0].id!;
      } else {
        // Create new customer
        const createResponse = await customersApi.create({
          givenName: customer.name.split(' ')[0],
          familyName: customer.name.split(' ').slice(1).join(' ') || '',
          emailAddress: customer.email,
          phoneNumber: customer.phone,
          idempotencyKey: randomUUID(),
        });

        if (createResponse.errors) {
          throw new Error('Failed to create customer');
        }

        customerId = createResponse.customer!.id!;
      }
    } catch (customerError) {
      console.error('Error with customer:', customerError);
      return NextResponse.json(
        { success: false, error: 'Failed to create/find customer' },
        { status: 500 }
      );
    }

    // Create the booking
    const bookingResponse = await bookingsApi.create({
      booking: {
        locationId: BUSINESS_CONFIG.locationId,
        customerId,
        startAt,
        appointmentSegments: serviceVariationId ? [
          {
            durationMinutes: durationMinutes || 240,
            serviceVariationId,
            teamMemberId: 'any',
          },
        ] : undefined,
        customerNote: note || '',
      },
      idempotencyKey: randomUUID(),
    });

    if (bookingResponse.errors) {
      console.error('Square booking errors:', bookingResponse.errors);
      return NextResponse.json(
        { success: false, error: 'Failed to create booking', details: bookingResponse.errors },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        bookingId: bookingResponse.booking?.id,
        customerId,
        startAt: bookingResponse.booking?.startAt,
        status: bookingResponse.booking?.status,
      },
    });
  } catch (error) {
    console.error('Error creating Square booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

// GET list bookings for a date range
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!startDate || !endDate) {
      return NextResponse.json(
        { success: false, error: 'startDate and endDate are required' },
        { status: 400 }
      );
    }

    const response = await bookingsApi.list({
      locationId: BUSINESS_CONFIG.locationId,
      startAtMin: startDate,
      startAtMax: endDate,
    });

    // Collect all bookings from the paged response
    const bookings = [];
    for await (const booking of response) {
      bookings.push(booking);
    }

    return NextResponse.json({
      success: true,
      data: {
        bookings,
      },
    });
  } catch (error) {
    console.error('Error fetching Square bookings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

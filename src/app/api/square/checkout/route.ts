import { NextRequest, NextResponse } from 'next/server';
import { checkoutApi, dollarsToCents, BUSINESS_CONFIG } from '@/lib/square';
import { randomUUID } from 'crypto';
import { Currency } from 'square';

// Package pricing (in dollars)
const PACKAGES: Record<string, { name: string; price: number; hours: number }> = {
  'jump-start': { name: 'Jump Start', price: 400, hours: 2 },
  'power-play': { name: 'Power Play', price: 500, hours: 3 },
  'pixel-prestige': { name: 'Pixel Prestige', price: 600, hours: 4 },
  'mini-marathon': { name: 'Mini Marathon', price: 700, hours: 5 },
  'elite-player': { name: 'Elite Player', price: 800, hours: 6 },
  'ultimate-gamer': { name: 'Ultimate Gamer', price: 900, hours: 7 },
  'all-day-play': { name: 'All Day Play', price: 1000, hours: 8 },
};

// Add-on pricing
const ADDONS: Record<string, { name: string; price: number }> = {
  'extra-hour': { name: 'Extra Hour', price: 150 },
  'vr-experience': { name: 'VR Station', price: 100 },
  'tournament': { name: 'Tournament Mode', price: 75 },
  'streaming': { name: 'Live Stream', price: 50 },
  'fog-machine': { name: 'Fog Machine', price: 50 },
  'led-lights': { name: 'LED Party Lights', price: 40 },
};

// Mileage fees
const MILEAGE_FEES: Record<string, number> = {
  'zone1': 0,    // 0-30 miles
  'zone2': 75,   // 31-50 miles
  'zone3': 125,  // 51-75 miles
};

const TAX_RATE = 0.0825; // 8.25%

// POST create checkout link for payment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      packageId,
      addOns = [],
      distance = 0,
      customer,
      eventDate,
      eventTime,
      depositOnly = true, // Default to 50% deposit
      redirectUrl,
    } = body;

    // Validate package
    const selectedPackage = PACKAGES[packageId];
    if (!selectedPackage) {
      return NextResponse.json(
        { success: false, error: 'Invalid package selected' },
        { status: 400 }
      );
    }

    // Calculate pricing
    let subtotal = selectedPackage.price;

    // Add add-ons
    const selectedAddOns = addOns
      .filter((id: string) => ADDONS[id])
      .map((id: string) => ADDONS[id]);

    subtotal += selectedAddOns.reduce((sum: number, addon: { price: number }) => sum + addon.price, 0);

    // Add mileage fee
    let mileageFee = 0;
    if (distance > 50) {
      mileageFee = MILEAGE_FEES['zone3'];
    } else if (distance > 30) {
      mileageFee = MILEAGE_FEES['zone2'];
    }
    subtotal += mileageFee;

    // Calculate tax
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    // For deposit, charge 50%
    const chargeAmount = depositOnly ? total * 0.5 : total;

    // Build line items for Square checkout
    const lineItems = [
      {
        name: `${selectedPackage.name} (${selectedPackage.hours} hours)${depositOnly ? ' - 50% Deposit' : ''}`,
        quantity: '1',
        basePriceMoney: {
          amount: dollarsToCents(depositOnly ? selectedPackage.price * 0.5 : selectedPackage.price),
          currency: Currency.Usd,
        },
      },
    ];

    // Add add-ons as line items
    selectedAddOns.forEach((addon: { name: string; price: number }) => {
      lineItems.push({
        name: `${addon.name}${depositOnly ? ' - 50% Deposit' : ''}`,
        quantity: '1',
        basePriceMoney: {
          amount: dollarsToCents(depositOnly ? addon.price * 0.5 : addon.price),
          currency: Currency.Usd,
        },
      });
    });

    // Add mileage fee if applicable
    if (mileageFee > 0) {
      lineItems.push({
        name: `Travel Fee (${distance > 50 ? '51-75' : '31-50'} miles)${depositOnly ? ' - 50% Deposit' : ''}`,
        quantity: '1',
        basePriceMoney: {
          amount: dollarsToCents(depositOnly ? mileageFee * 0.5 : mileageFee),
          currency: Currency.Usd,
        },
      });
    }

    // Create payment link using Square Checkout API
    const response = await checkoutApi.paymentLinks.create({
      idempotencyKey: randomUUID(),
      order: {
        locationId: BUSINESS_CONFIG.locationId,
        lineItems,
        taxes: [
          {
            name: 'Sales Tax',
            percentage: (TAX_RATE * 100).toString(),
            scope: 'ORDER',
          },
        ],
        metadata: {
          packageId,
          eventDate: eventDate || '',
          eventTime: eventTime || '',
          customerName: customer?.name || '',
          customerEmail: customer?.email || '',
          customerPhone: customer?.phone || '',
          depositOnly: depositOnly.toString(),
        },
      },
      checkoutOptions: {
        redirectUrl: redirectUrl || `${process.env.NEXT_PUBLIC_SITE_URL}/book/success`,
        askForShippingAddress: false,
        acceptedPaymentMethods: {
          applePay: true,
          googlePay: true,
          cashAppPay: true,
          afterpayClearpay: true,
        },
      },
      prePopulatedData: customer ? {
        buyerEmail: customer.email,
        buyerPhoneNumber: customer.phone,
      } : undefined,
    });

    if (response.errors) {
      console.error('Square checkout errors:', response.errors);
      return NextResponse.json(
        { success: false, error: 'Failed to create checkout', details: response.errors },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        checkoutUrl: response.paymentLink?.url,
        orderId: response.paymentLink?.orderId,
        pricing: {
          package: selectedPackage.price,
          addOns: selectedAddOns.reduce((sum: number, a: { price: number }) => sum + a.price, 0),
          mileageFee,
          subtotal,
          tax: Math.round(tax * 100) / 100,
          total: Math.round(total * 100) / 100,
          chargeAmount: Math.round(chargeAmount * 100) / 100,
          isDeposit: depositOnly,
        },
      },
    });
  } catch (error) {
    console.error('Error creating Square checkout:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create checkout' },
      { status: 500 }
    );
  }
}

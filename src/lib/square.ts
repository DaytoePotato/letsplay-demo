import { SquareClient, SquareEnvironment } from 'square';

// Initialize Square client
const squareClient = new SquareClient({
  token: process.env.SQUARE_ACCESS_TOKEN,
  environment: process.env.SQUARE_ENVIRONMENT === 'production'
    ? SquareEnvironment.Production
    : SquareEnvironment.Sandbox,
});

export const bookingsApi = squareClient.bookings;
export const catalogApi = squareClient.catalog;
export const customersApi = squareClient.customers;
export const paymentsApi = squareClient.payments;
export const checkoutApi = squareClient.checkout;
export const locationsApi = squareClient.locations;
export const teamApi = squareClient.team;

// Business configuration
export const BUSINESS_CONFIG = {
  locationId: process.env.SQUARE_LOCATION_ID || '',
  timezone: 'America/Chicago', // Central Texas
  bufferMinutes: 120, // 2 hours between events
  operatingHours: {
    start: '10:00',
    end: '23:00', // 11 PM
  },
  operatingDays: [0, 1, 2, 3, 4, 5, 6], // All 7 days (0=Sunday)
};

// Package mapping to Square catalog items (you'll create these in Square)
export const PACKAGE_CATALOG_MAP: Record<string, string> = {
  'jump-start': process.env.SQUARE_CATALOG_JUMP_START || '',
  'power-play': process.env.SQUARE_CATALOG_POWER_PLAY || '',
  'pixel-prestige': process.env.SQUARE_CATALOG_PIXEL_PRESTIGE || '',
  'mini-marathon': process.env.SQUARE_CATALOG_MINI_MARATHON || '',
  'elite-player': process.env.SQUARE_CATALOG_ELITE_PLAYER || '',
  'ultimate-gamer': process.env.SQUARE_CATALOG_ULTIMATE_GAMER || '',
  'all-day-play': process.env.SQUARE_CATALOG_ALL_DAY_PLAY || '',
};

// Helper to convert BigInt to number (Square SDK returns BigInt)
export function bigIntToNumber(value: bigint | undefined): number {
  if (value === undefined) return 0;
  return Number(value);
}

// Helper to convert cents to dollars
export function centsToDollars(cents: number): number {
  return cents / 100;
}

// Helper to convert dollars to cents
export function dollarsToCents(dollars: number): bigint {
  return BigInt(Math.round(dollars * 100));
}

export default squareClient;

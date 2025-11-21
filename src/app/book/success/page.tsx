'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function SuccessContent() {
  const searchParams = useSearchParams();
  const [bookingDetails, setBookingDetails] = useState<{
    orderId?: string;
    transactionId?: string;
  } | null>(null);

  useEffect(() => {
    // Get booking details from URL params (Square redirects with these)
    const orderId = searchParams.get('orderId');
    const transactionId = searchParams.get('transactionId');

    if (orderId || transactionId) {
      setBookingDetails({ orderId: orderId || undefined, transactionId: transactionId || undefined });
    }

    // Award XP for completing a booking
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      const xpReward = 200; // XP for booking
      let newXp = profile.xp + xpReward;
      let newLevel = profile.level;
      let newXpToNext = profile.xpToNextLevel;

      while (newXp >= newXpToNext) {
        newXp -= newXpToNext;
        newLevel++;
        newXpToNext = Math.floor(newXpToNext * 1.5);
      }

      // Add achievement if first booking
      const achievements = [...profile.achievements];
      if (!achievements.includes('first_booking')) {
        achievements.push('first_booking');
      }

      const updatedProfile = {
        ...profile,
        xp: newXp,
        level: newLevel,
        xpToNextLevel: newXpToNext,
        achievements,
      };

      localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    }
  }, [searchParams]);

  return (
    <div className="container-cosmic max-w-2xl text-center">
      {/* Success Animation */}
      <div className="relative mb-8">
        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-energy to-pulsar flex items-center justify-center animate-pulse">
          <span className="text-6xl">✓</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-40 h-40 rounded-full border-4 border-energy/30 animate-ping" />
        </div>
      </div>

      {/* Header */}
      <span className="level-badge mb-4 inline-block">Quest Accepted!</span>
      <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
        Booking <span className="text-gradient-cosmic">Confirmed</span>
      </h1>

      <p className="text-plasma-muted text-lg mb-8">
        Your gaming quest has been secured! Get ready for an epic adventure.
      </p>

      {/* XP Reward */}
      <div className="glass-panel rounded-xl p-6 mb-8 inline-block">
        <p className="text-sm text-plasma-muted mb-2">Quest Completion Reward</p>
        <p className="text-3xl font-display font-bold text-gradient-cosmic">+200 XP</p>
        <p className="text-xs text-energy mt-2">+ Achievement Unlocked: Quest Accepted!</p>
      </div>

      {/* Booking Reference */}
      {bookingDetails?.orderId && (
        <div className="glass-panel rounded-xl p-6 mb-8">
          <p className="text-sm text-plasma-muted mb-2">Booking Reference</p>
          <p className="font-mono text-pulsar text-lg">{bookingDetails.orderId}</p>
        </div>
      )}

      {/* What's Next */}
      <div className="glass-panel rounded-xl p-6 mb-8 text-left">
        <h3 className="font-display font-bold text-white mb-4 text-center">What Happens Next?</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-energy/20 flex items-center justify-center text-energy shrink-0">
              1
            </div>
            <div>
              <p className="font-semibold text-white">Confirmation Email</p>
              <p className="text-sm text-plasma-muted">
                You&apos;ll receive a detailed confirmation email shortly with all event details.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-pulsar/20 flex items-center justify-center text-pulsar shrink-0">
              2
            </div>
            <div>
              <p className="font-semibold text-white">Pre-Event Reminder</p>
              <p className="text-sm text-plasma-muted">
                We&apos;ll send a reminder 24 hours before your event with final preparations.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-nova/20 flex items-center justify-center text-nova shrink-0">
              3
            </div>
            <div>
              <p className="font-semibold text-white">Game Day!</p>
              <p className="text-sm text-plasma-muted">
                Our crew arrives 30 minutes early to set up. Get ready for gaming greatness!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/profile" className="btn-cosmic">
          View Your Profile
        </Link>
        <Link href="/" className="btn-portal">
          Return to Portal
        </Link>
      </div>

      {/* Support */}
      <p className="text-sm text-plasma-muted mt-8">
        Questions? Contact us at{' '}
        <a href="mailto:info@letsplayvidgames.com" className="text-pulsar hover:text-nova">
          info@letsplayvidgames.com
        </a>
        {' '}or{' '}
        <a href="tel:+15125550000" className="text-pulsar hover:text-nova">
          (512) 555-GAME
        </a>
      </p>
    </div>
  );
}

export default function BookingSuccess() {
  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <Suspense fallback={
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova animate-pulse" />
          <p className="text-plasma-muted">Loading...</p>
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </div>
  );
}

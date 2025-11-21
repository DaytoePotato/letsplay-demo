'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Package data
const packages = [
  { id: 'jump-start', name: 'Jump Start', hours: 2, price: 400, desc: 'Quick Play Fix', tier: 'bronze' },
  { id: 'power-play', name: 'Power Play', hours: 3, price: 500, desc: 'Game & Go', tier: 'bronze' },
  { id: 'pixel-prestige', name: 'Pixel Prestige', hours: 4, price: 600, desc: 'Midday Madness', tier: 'silver' },
  { id: 'mini-marathon', name: 'Mini Marathon', hours: 5, price: 700, desc: 'Extended Adventure', tier: 'silver' },
  { id: 'elite-player', name: 'Elite Player', hours: 6, price: 800, desc: 'Pro Gamer Session', tier: 'gold' },
  { id: 'ultimate-gamer', name: 'Ultimate Gamer', hours: 7, price: 900, desc: 'Near Epic Experience', tier: 'gold' },
  { id: 'all-day-play', name: 'All Day Play', hours: 8, price: 1000, desc: 'Legendary Marathon', tier: 'legendary' },
];

// Add-ons
const addOns = [
  { id: 'extra-hour', name: 'Extra Hour', price: 150, icon: '⏱️' },
  { id: 'vr-experience', name: 'VR Station', price: 100, icon: '🥽' },
  { id: 'tournament', name: 'Tournament Mode', price: 75, icon: '🏆' },
  { id: 'streaming', name: 'Live Stream', price: 50, icon: '📺' },
  { id: 'fog-machine', name: 'Fog Machine', price: 50, icon: '🌫️' },
  { id: 'led-lights', name: 'LED Party Lights', price: 40, icon: '💡' },
];

// Quest steps
const questSteps = [
  { id: 1, name: 'Select Mission', icon: '⚔️', challenge: 'Choose Your Quest' },
  { id: 2, name: 'Set Time Coordinates', icon: '🕐', challenge: 'Lock In Time' },
  { id: 3, name: 'Map Location', icon: '📍', challenge: 'Mark Your Territory' },
  { id: 4, name: 'Equip Power-Ups', icon: '⚡', challenge: 'Enhance Your Quest' },
  { id: 5, name: 'Hero Registration', icon: '🦸', challenge: 'Identify Yourself' },
  { id: 6, name: 'Secure Loot', icon: '💎', challenge: 'Complete Payment' },
];

interface BookingData {
  package: string;
  date: string;
  time: string;
  address: string;
  city: string;
  zip: string;
  distance: number;
  addOns: string[];
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export default function BookingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [booking, setBooking] = useState<BookingData>({
    package: '',
    date: '',
    time: '',
    address: '',
    city: '',
    zip: '',
    distance: 0,
    addOns: [],
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  // Get package from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    if (pkg) {
      setBooking(prev => ({ ...prev, package: pkg }));
    }
  }, []);

  const selectedPackage = packages.find(p => p.id === booking.package);

  // Calculate pricing
  const calculateTotal = () => {
    let total = selectedPackage?.price || 0;

    // Add-ons
    booking.addOns.forEach(addonId => {
      const addon = addOns.find(a => a.id === addonId);
      if (addon) total += addon.price;
    });

    // Mileage fee
    if (booking.distance > 30 && booking.distance <= 50) {
      total += 75;
    } else if (booking.distance > 50) {
      total += 125;
    }

    // Tax
    const tax = total * 0.0825;
    return { subtotal: total, tax, total: total + tax };
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const toggleAddOn = (addonId: string) => {
    setBooking(prev => ({
      ...prev,
      addOns: prev.addOns.includes(addonId)
        ? prev.addOns.filter(id => id !== addonId)
        : [...prev.addOns, addonId],
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return booking.package !== '';
      case 2: return booking.date !== '' && booking.time !== '';
      case 3: return booking.address !== '' && booking.city !== '' && booking.zip !== '';
      case 4: return true;
      case 5: return booking.name !== '' && booking.email !== '' && booking.phone !== '';
      default: return true;
    }
  };

  const pricing = calculateTotal();

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="level-badge mb-4">Booking Quest</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Begin Your <span className="text-gradient-cosmic">Adventure</span>
          </h1>
          <p className="text-plasma-muted">Complete each challenge to secure your quest</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {questSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`relative flex flex-col items-center ${
                  index < questSteps.length - 1 ? 'flex-1' : ''
                }`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                    currentStep > step.id
                      ? 'bg-energy text-cosmic-black'
                      : currentStep === step.id
                      ? 'bg-gradient-to-br from-pulsar to-nova text-cosmic-black animate-pulse'
                      : 'glass-panel text-plasma-muted'
                  }`}>
                    {currentStep > step.id ? '✓' : step.icon}
                  </div>
                  <span className={`text-xs mt-2 hidden sm:block ${
                    currentStep >= step.id ? 'text-pulsar' : 'text-plasma-muted'
                  }`}>
                    {step.name}
                  </span>
                </div>
                {index < questSteps.length - 1 && (
                  <div className={`hidden sm:block h-0.5 w-full mx-2 ${
                    currentStep > step.id ? 'bg-energy' : 'bg-white/10'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className={`glass-panel rounded-xl p-6 transition-all duration-300 ${
              isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              {/* Challenge Header */}
              <div className="text-center mb-6 pb-6 border-b border-white/10">
                <span className="text-3xl mb-2 block">{questSteps[currentStep - 1].icon}</span>
                <h2 className="text-xl font-display font-bold text-gradient-cosmic">
                  {questSteps[currentStep - 1].challenge}
                </h2>
              </div>

              {/* Step 1: Package Selection */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Select your mission tier to begin the quest
                  </p>
                  <div className="grid gap-3">
                    {packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        onClick={() => setBooking(prev => ({ ...prev, package: pkg.id }))}
                        className={`p-4 rounded-lg text-left transition-all flex items-center justify-between ${
                          booking.package === pkg.id
                            ? 'bg-gradient-to-r from-pulsar/20 to-nova/20 border border-pulsar'
                            : 'glass-panel hover:border-pulsar/50'
                        }`}
                      >
                        <div>
                          <h3 className="font-display font-bold text-white">{pkg.name}</h3>
                          <p className="text-sm text-plasma-muted">{pkg.desc} • {pkg.hours} Hours</p>
                        </div>
                        <span className={`text-xl font-display font-bold ${
                          booking.package === pkg.id ? 'text-energy' : 'text-pulsar'
                        }`}>
                          ${pkg.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Set your temporal coordinates for the quest
                  </p>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Quest Date</label>
                    <input
                      type="date"
                      value={booking.date}
                      onChange={(e) => setBooking(prev => ({ ...prev, date: e.target.value }))}
                      className="input-cosmic w-full"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Quest Time</label>
                    <select
                      value={booking.time}
                      onChange={(e) => setBooking(prev => ({ ...prev, time: e.target.value }))}
                      className="input-cosmic w-full"
                    >
                      <option value="">Select time slot</option>
                      <option value="09:00">9:00 AM - Morning Quest</option>
                      <option value="10:00">10:00 AM - Early Adventure</option>
                      <option value="11:00">11:00 AM - Midday Mission</option>
                      <option value="12:00">12:00 PM - Noon Raid</option>
                      <option value="13:00">1:00 PM - Afternoon Quest</option>
                      <option value="14:00">2:00 PM - Day Battle</option>
                      <option value="15:00">3:00 PM - Late Day Run</option>
                      <option value="16:00">4:00 PM - Evening Prep</option>
                      <option value="17:00">5:00 PM - Twilight Quest</option>
                      <option value="18:00">6:00 PM - Night Mission</option>
                    </select>
                  </div>
                  <div className="p-4 rounded-lg bg-cosmic-deep text-sm">
                    <p className="text-plasma-muted">
                      <span className="text-energy">⚡ Pro Tip:</span> Weekend quests book quickly!
                      Reserve early for legendary status.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Mark your territory on the map
                  </p>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Street Address</label>
                    <input
                      type="text"
                      value={booking.address}
                      onChange={(e) => setBooking(prev => ({ ...prev, address: e.target.value }))}
                      placeholder="123 Quest Lane"
                      className="input-cosmic w-full"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-plasma-muted mb-2">City</label>
                      <input
                        type="text"
                        value={booking.city}
                        onChange={(e) => setBooking(prev => ({ ...prev, city: e.target.value }))}
                        placeholder="Austin"
                        className="input-cosmic w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-plasma-muted mb-2">ZIP Code</label>
                      <input
                        type="text"
                        value={booking.zip}
                        onChange={(e) => setBooking(prev => ({ ...prev, zip: e.target.value }))}
                        placeholder="78701"
                        className="input-cosmic w-full"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">
                      Distance from Austin (miles)
                    </label>
                    <input
                      type="number"
                      value={booking.distance || ''}
                      onChange={(e) => setBooking(prev => ({ ...prev, distance: parseInt(e.target.value) || 0 }))}
                      placeholder="0"
                      className="input-cosmic w-full"
                      min="0"
                      max="75"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className={`p-2 rounded-lg ${booking.distance <= 30 ? 'bg-energy/20 border border-energy' : 'bg-cosmic-deep'}`}>
                      <p className="font-bold text-energy">0-30 mi</p>
                      <p className="text-plasma-muted">FREE</p>
                    </div>
                    <div className={`p-2 rounded-lg ${booking.distance > 30 && booking.distance <= 50 ? 'bg-pulsar/20 border border-pulsar' : 'bg-cosmic-deep'}`}>
                      <p className="font-bold text-pulsar">31-50 mi</p>
                      <p className="text-plasma-muted">+$75</p>
                    </div>
                    <div className={`p-2 rounded-lg ${booking.distance > 50 ? 'bg-nova/20 border border-nova' : 'bg-cosmic-deep'}`}>
                      <p className="font-bold text-nova">51-75 mi</p>
                      <p className="text-plasma-muted">+$125</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Add-ons */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Enhance your quest with power-ups (optional)
                  </p>
                  <div className="grid gap-3">
                    {addOns.map((addon) => (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddOn(addon.id)}
                        className={`p-4 rounded-lg text-left transition-all flex items-center gap-4 ${
                          booking.addOns.includes(addon.id)
                            ? 'bg-gradient-to-r from-pulsar/20 to-nova/20 border border-pulsar'
                            : 'glass-panel hover:border-pulsar/50'
                        }`}
                      >
                        <span className="text-2xl">{addon.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{addon.name}</h4>
                        </div>
                        <span className={`font-display font-bold ${
                          booking.addOns.includes(addon.id) ? 'text-energy' : 'text-pulsar'
                        }`}>
                          +${addon.price}
                        </span>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          booking.addOns.includes(addon.id)
                            ? 'border-energy bg-energy text-cosmic-black'
                            : 'border-plasma-muted'
                        }`}>
                          {booking.addOns.includes(addon.id) && '✓'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Customer Info */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Register your hero identity
                  </p>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Hero Name</label>
                    <input
                      type="text"
                      value={booking.name}
                      onChange={(e) => setBooking(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your full name"
                      className="input-cosmic w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Communication Frequency (Email)</label>
                    <input
                      type="email"
                      value={booking.email}
                      onChange={(e) => setBooking(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="hero@email.com"
                      className="input-cosmic w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Signal Code (Phone)</label>
                    <input
                      type="tel"
                      value={booking.phone}
                      onChange={(e) => setBooking(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="(512) 555-0000"
                      className="input-cosmic w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Mission Notes (Optional)</label>
                    <textarea
                      value={booking.notes}
                      onChange={(e) => setBooking(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Special requests, gate codes, birthday hero name..."
                      className="input-cosmic w-full h-24 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 6: Payment */}
              {currentStep === 6 && (
                <div className="space-y-6">
                  <p className="text-sm text-plasma-muted text-center mb-4">
                    Secure your loot to complete the quest
                  </p>

                  {/* Order Summary */}
                  <div className="p-4 rounded-lg bg-cosmic-deep">
                    <h4 className="font-display font-bold text-white mb-4">Quest Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-plasma-muted">{selectedPackage?.name}</span>
                        <span className="text-white">${selectedPackage?.price}</span>
                      </div>
                      {booking.addOns.map(addonId => {
                        const addon = addOns.find(a => a.id === addonId);
                        return addon ? (
                          <div key={addonId} className="flex justify-between">
                            <span className="text-plasma-muted">{addon.name}</span>
                            <span className="text-white">${addon.price}</span>
                          </div>
                        ) : null;
                      })}
                      {booking.distance > 30 && (
                        <div className="flex justify-between">
                          <span className="text-plasma-muted">Travel Fee</span>
                          <span className="text-white">
                            ${booking.distance > 50 ? 125 : 75}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t border-white/10">
                        <span className="text-plasma-muted">Tax (8.25%)</span>
                        <span className="text-white">${pricing.tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/10">
                        <span className="font-bold text-white">Total</span>
                        <span className="font-display font-bold text-energy text-lg">
                          ${pricing.total.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/10 bg-pulsar/10 -mx-4 px-4 py-2">
                        <span className="font-bold text-pulsar">Deposit (50%)</span>
                        <span className="font-display font-bold text-pulsar text-lg">
                          ${(pricing.total / 2).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div className="space-y-3">
                    <button
                      className="btn-cosmic w-full text-lg py-4 flex items-center justify-center gap-3"
                      onClick={async () => {
                        try {
                          const response = await fetch('/api/square/checkout', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              packageId: booking.package,
                              addOns: booking.addOns,
                              distance: booking.distance,
                              customer: {
                                name: booking.name,
                                email: booking.email,
                                phone: booking.phone,
                              },
                              eventDate: booking.date,
                              eventTime: booking.time,
                              depositOnly: true,
                            }),
                          });
                          const data = await response.json();
                          if (data.success && data.data.checkoutUrl) {
                            window.location.href = data.data.checkoutUrl;
                          } else {
                            alert('Payment system is being configured. Please contact us to complete your booking.');
                          }
                        } catch {
                          alert('Payment system is being configured. Please contact us to complete your booking.');
                        }
                      }}
                    >
                      <span>💳</span>
                      Pay Deposit - ${(pricing.total / 2).toFixed(2)}
                    </button>

                    <div className="flex items-center gap-2 justify-center text-xs text-plasma-muted">
                      <span>Accepts:</span>
                      <span>💳 Card</span>
                      <span>•</span>
                      <span> Apple Pay</span>
                      <span>•</span>
                      <span>Cash App</span>
                    </div>
                  </div>

                  <p className="text-xs text-plasma-muted text-center">
                    A 50% deposit secures your quest date. Remaining balance of ${(pricing.total / 2).toFixed(2)} due day of event.
                  </p>
                </div>
              )}

              {/* Navigation */}
              {currentStep < 6 && (
                <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={`btn-portal ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    ← Previous
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`btn-cosmic ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {currentStep === 5 ? 'Review Quest' : 'Continue'} →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Quest Summary */}
          <div className="lg:col-span-1">
            <div className="glass-panel rounded-xl p-6 sticky top-24">
              <h3 className="font-display font-bold text-white mb-4">Quest Details</h3>

              {selectedPackage ? (
                <>
                  <div className="p-4 rounded-lg bg-cosmic-deep mb-4">
                    <p className="text-sm text-plasma-muted">Selected Mission</p>
                    <p className="font-display font-bold text-gradient-cosmic text-lg">
                      {selectedPackage.name}
                    </p>
                    <p className="text-sm text-plasma-muted">{selectedPackage.hours} Hours</p>
                  </div>

                  {booking.date && (
                    <div className="mb-4">
                      <p className="text-sm text-plasma-muted">Quest Date</p>
                      <p className="font-semibold text-white">
                        {new Date(booking.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      {booking.time && (
                        <p className="text-sm text-pulsar">{booking.time}</p>
                      )}
                    </div>
                  )}

                  {booking.addOns.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-plasma-muted mb-2">Power-Ups</p>
                      <div className="flex flex-wrap gap-2">
                        {booking.addOns.map(addonId => {
                          const addon = addOns.find(a => a.id === addonId);
                          return addon ? (
                            <span key={addonId} className="level-badge text-xs">
                              {addon.icon} {addon.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-plasma-muted">Subtotal</span>
                      <span className="text-white">${pricing.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-plasma-muted">Tax</span>
                      <span className="text-white">${pricing.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-white/10">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-display font-bold text-energy text-xl">
                        ${pricing.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <span className="text-4xl mb-4 block">⚔️</span>
                  <p className="text-plasma-muted">Select a mission to begin</p>
                </div>
              )}

              {/* XP Reward Preview */}
              <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-pulsar/10 to-nova/10 border border-pulsar/30">
                <p className="text-xs text-plasma-muted mb-1">Quest Completion Reward</p>
                <p className="font-display font-bold text-gradient-cosmic">
                  +{selectedPackage ? selectedPackage.hours * 50 : 0} XP
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Help Link */}
        <div className="text-center mt-8">
          <p className="text-sm text-plasma-muted">
            Need assistance?{' '}
            <Link href="/nexus" className="text-pulsar hover:text-nova transition-colors">
              Contact Nexus Core
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

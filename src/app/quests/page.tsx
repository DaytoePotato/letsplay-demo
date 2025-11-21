'use client';

import { useState } from 'react';
import Link from 'next/link';

// All packages
const packages = [
  { id: 'jump-start', name: 'Jump Start', hours: 2, price: 400, desc: 'Quick Play Fix - Perfect for Short Events!', tier: 'bronze' },
  { id: 'power-play', name: 'Power Play', hours: 3, price: 500, desc: 'Game & Go - Great for a Brief Day of Fun!', tier: 'bronze' },
  { id: 'pixel-prestige', name: 'Pixel Prestige', hours: 4, price: 600, desc: 'Midday Madness - Keep the Party Rolling!', tier: 'silver' },
  { id: 'mini-marathon', name: 'Mini Marathon', hours: 5, price: 700, desc: 'Extended Adventure - More Gaming Time!', tier: 'silver' },
  { id: 'elite-player', name: 'Elite Player', hours: 6, price: 800, desc: 'Pro Gamer Session - Serious Fun Awaits!', tier: 'gold' },
  { id: 'ultimate-gamer', name: 'Ultimate Gamer', hours: 7, price: 900, desc: 'Near Epic Experience - Maximum Gaming!', tier: 'gold' },
  { id: 'all-day-play', name: 'All Day Play', hours: 8, price: 1000, desc: 'Legendary Marathon - The Ultimate Quest!', tier: 'legendary' },
];

// Add-ons
const addOns = [
  { id: 'extra-hour', name: 'Extra Hour', price: 150, icon: '⏱️', desc: 'Extend the adventure' },
  { id: 'vr-experience', name: 'VR Station', price: 100, icon: '🥽', desc: 'Virtual reality gaming' },
  { id: 'tournament', name: 'Tournament Mode', price: 75, icon: '🏆', desc: 'Competitive bracket setup' },
  { id: 'streaming', name: 'Live Stream', price: 50, icon: '📺', desc: 'Stream to social media' },
  { id: 'fog-machine', name: 'Fog Machine', price: 50, icon: '🌫️', desc: 'Epic atmosphere effects' },
  { id: 'led-lights', name: 'LED Party Lights', price: 40, icon: '💡', desc: 'RGB lighting setup' },
];

export default function QuestHub() {
  const [selectedTier, setSelectedTier] = useState<string>('all');

  const filteredPackages = selectedTier === 'all'
    ? packages
    : packages.filter(p => p.tier === selectedTier);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return 'text-amber-600';
      case 'silver': return 'text-gray-300';
      case 'gold': return 'text-yellow-400';
      case 'legendary': return 'text-gradient-cosmic';
      default: return 'text-white';
    }
  };

  const getTierBorder = (tier: string) => {
    switch (tier) {
      case 'legendary': return 'border-nova/50 ring-2 ring-nova/30';
      case 'gold': return 'border-yellow-400/30';
      case 'silver': return 'border-gray-300/30';
      default: return 'border-pulsar/20';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="section-header">
          <span className="level-badge mb-4">Mission Select</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Quest <span className="text-gradient-cosmic">Hub</span>
          </h1>
          <p className="text-plasma-muted max-w-2xl mx-auto">
            Choose your mission, Hero. Each quest offers a unique gaming experience
            tailored to your party&apos;s needs.
          </p>
        </div>

        {/* Tier Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['all', 'bronze', 'silver', 'gold', 'legendary'].map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedTier(tier)}
              className={`px-4 py-2 rounded-lg font-display text-sm uppercase transition-all ${
                selectedTier === tier
                  ? 'bg-gradient-to-r from-pulsar to-nova text-cosmic-black'
                  : 'glass-panel text-plasma-muted hover:text-pulsar'
              }`}
            >
              {tier === 'all' ? '🌟 All Missions' : `${tier === 'legendary' ? '⭐' : '🎯'} ${tier}`}
            </button>
          ))}
        </div>

        {/* Package Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`card-mission p-6 ${getTierBorder(pkg.tier)} relative group`}
            >
              {pkg.tier === 'legendary' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-pulsar to-nova rounded-full text-xs font-bold text-cosmic-black">
                  LEGENDARY
                </div>
              )}

              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <span className={`level-badge ${getTierColor(pkg.tier)}`}>
                  {pkg.tier.toUpperCase()}
                </span>
                <span className="text-sm text-plasma-muted">{pkg.hours} Hours</span>
              </div>

              {/* Info */}
              <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-pulsar transition-colors">
                {pkg.name}
              </h3>
              <p className="text-sm text-plasma-muted mb-4">{pkg.desc}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6 text-sm">
                <li className="flex items-center gap-2 text-plasma-muted">
                  <span className="text-energy">✓</span> Up to 24 players
                </li>
                <li className="flex items-center gap-2 text-plasma-muted">
                  <span className="text-energy">✓</span> All consoles included
                </li>
                <li className="flex items-center gap-2 text-plasma-muted">
                  <span className="text-energy">✓</span> Climate controlled
                </li>
                {pkg.hours >= 5 && (
                  <li className="flex items-center gap-2 text-plasma-muted">
                    <span className="text-energy">✓</span> Tournament mode
                  </li>
                )}
              </ul>

              {/* Price */}
              <div className="mb-4">
                <span className={`text-3xl font-display font-bold ${getTierColor(pkg.tier)}`}>
                  ${pkg.price}
                </span>
              </div>

              {/* CTA */}
              <Link
                href={`/book?package=${pkg.id}`}
                className={`block w-full text-center py-3 rounded-lg font-display font-bold uppercase tracking-wider transition-all ${
                  pkg.tier === 'legendary'
                    ? 'btn-cosmic text-sm'
                    : 'btn-portal text-sm'
                }`}
              >
                Accept Quest
              </Link>
            </div>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-display font-bold text-center mb-8">
            Power-Up <span className="text-gradient-cosmic">Add-ons</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map((addon) => (
              <div key={addon.id} className="glass-panel rounded-lg p-4 flex items-center gap-4 hover:border-pulsar/50 transition-all">
                <div className="w-12 h-12 rounded-lg bg-cosmic-deep flex items-center justify-center text-2xl">
                  {addon.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{addon.name}</h4>
                  <p className="text-xs text-plasma-muted">{addon.desc}</p>
                </div>
                <span className="text-energy font-display font-bold">+${addon.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mileage Zones */}
        <div className="glass-panel rounded-xl p-6 mb-16">
          <h3 className="font-display font-bold text-white mb-4 text-center">
            📍 Travel Zone Fees
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-lg bg-cosmic-deep">
              <p className="text-energy font-bold">0-30 miles</p>
              <p className="text-sm text-plasma-muted">FREE</p>
            </div>
            <div className="p-3 rounded-lg bg-cosmic-deep">
              <p className="text-pulsar font-bold">31-50 miles</p>
              <p className="text-sm text-plasma-muted">+$75</p>
            </div>
            <div className="p-3 rounded-lg bg-cosmic-deep">
              <p className="text-nova font-bold">51-75 miles</p>
              <p className="text-sm text-plasma-muted">+$125</p>
            </div>
          </div>
          <p className="text-xs text-plasma-muted text-center mt-4">
            * Tax rate: 8.25% added at checkout
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold mb-4">
            Ready to <span className="text-gradient-cosmic">Conquer</span>?
          </h2>
          <p className="text-plasma-muted mb-6">
            Select any mission above or start the booking wizard for guidance.
          </p>
          <Link href="/book" className="btn-cosmic text-lg px-10 py-4">
            ⚡ Start Booking Quest
          </Link>
        </div>
      </div>
    </div>
  );
}

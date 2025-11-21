'use client';

import Link from 'next/link';

// Package data
const packages = [
  { id: 'quick', name: 'Jump Start', hours: 2, price: 400, desc: 'Quick Play Fix - Perfect for Short Events!' },
  { id: 'power', name: 'Power Play', hours: 3, price: 500, desc: 'Game & Go - Great for a Brief Day of Fun!' },
  { id: 'pixel', name: 'Pixel Prestige', hours: 4, price: 600, desc: 'Midday Madness - Keep the Party Rolling!' },
  { id: 'marathon', name: 'Mini Marathon', hours: 5, price: 700, desc: 'Extended Adventure - More Gaming Time!' },
];

export default function Portal() {
  return (
    <>
      {/* Hero / Portal Gateway */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Starfield effect */}
          <div className="absolute inset-0 bg-cosmic-black">
            {[...Array(100)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  opacity: Math.random() * 0.8 + 0.2,
                }}
              />
            ))}
          </div>

          {/* Cosmic glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pulsar/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nova/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-pulsar/10 to-transparent rounded-full" />
        </div>

        <div className="container-cosmic relative z-10 text-center pt-20">
          {/* Portal Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8">
            <span className="w-2 h-2 rounded-full bg-energy animate-pulse" />
            <span className="text-sm text-plasma">Central Texas Gaming Metaverse</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
            <span className="block text-white">Enter The</span>
            <span className="block text-gradient-cosmic glitch" data-text="Gaming Realm">
              Gaming Realm
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-plasma-muted mb-10 max-w-2xl mx-auto">
            Your quest awaits, Hero. Embark on epic adventures, conquer legendary parties,
            and forge unforgettable memories in Central Texas&apos;s premier mobile gaming metaverse.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/book" className="btn-cosmic text-lg px-10 py-4">
              ⚡ Embark on Quest
            </Link>
            <Link href="/quests" className="btn-portal text-lg px-10 py-4">
              🗺️ Explore Realms
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div>
              <p className="text-3xl font-display font-bold text-neon-blue">500+</p>
              <p className="text-sm text-plasma-muted">Quests Completed</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-neon-pink">5★</p>
              <p className="text-sm text-plasma-muted">Legendary Rating</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-energy">24</p>
              <p className="text-sm text-plasma-muted">Heroes Per Quest</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-pulsar/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 rounded-full bg-pulsar" />
          </div>
        </div>
      </section>

      {/* Featured Quests */}
      <section className="py-20 relative">
        <div className="container-cosmic">
          <div className="section-header">
            <span className="level-badge mb-4">Quest Selection</span>
            <h2 className="text-white">
              Choose Your <span className="text-gradient-cosmic">Mission</span>
            </h2>
            <p className="text-plasma-muted">Select a quest package to begin your adventure</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <div key={pkg.id} className="card-mission p-6 group">
                {/* Mission Number */}
                <div className="flex items-center justify-between mb-4">
                  <span className="level-badge">Mission {index + 1}</span>
                  <span className="text-xs text-plasma-muted">{pkg.hours} Hours</span>
                </div>

                {/* Package Info */}
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-pulsar transition-colors">
                  {pkg.name}
                </h3>
                <p className="text-sm text-plasma-muted mb-4">{pkg.desc}</p>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-3xl font-display font-bold text-gradient-cosmic">
                    ${pkg.price}
                  </span>
                </div>

                {/* CTA */}
                <Link
                  href={`/book?package=${pkg.id}`}
                  className="block w-full text-center btn-portal text-sm py-2"
                >
                  Accept Quest
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/quests" className="btn-cosmic">
              View All Missions →
            </Link>
          </div>
        </div>
      </section>

      {/* About / Lore Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-cosmic-deep/50" />

        <div className="container-cosmic relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="level-badge mb-4">Origin Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                The Legend of <span className="text-gradient-cosmic">Let&apos;s Play</span>
              </h2>

              <div className="space-y-4 text-plasma-muted">
                <p>
                  In the realm of Central Texas, a legendary hero emerged from the ranks
                  of the U.S. military with a sacred mission: to bring the joy of gaming
                  to every celebration, every gathering, every quest for fun.
                </p>
                <p>
                  Armed with state-of-the-art gaming vessels and an arsenal of the finest
                  games across all platforms, Let&apos;s Play Video Games was forged—a beacon
                  of entertainment in the gaming metaverse.
                </p>
                <p>
                  Now, heroes like you can embark on epic quests, conquering birthday
                  celebrations, corporate gatherings, and special events with the power
                  of mobile gaming.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-energy/20 border border-energy/40">
                  <span className="text-energy">⭐</span>
                  <span className="text-energy font-medium text-sm">Veteran-Owned</span>
                </div>
                <div className="level-badge">
                  <span>🏆</span>
                  <span>500+ Quests</span>
                </div>
                <div className="level-badge">
                  <span>⭐</span>
                  <span>5-Star Rating</span>
                </div>
              </div>
            </div>

            {/* 3D Truck Placeholder */}
            <div className="relative">
              <div className="aspect-square rounded-2xl glass-panel flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center animate-float">
                    <span className="text-6xl">🎮</span>
                  </div>
                  <p className="text-sm text-plasma-muted">
                    3D Interactive Truck<br />Coming Soon
                  </p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-16 h-16 border border-pulsar/30 rounded-lg" />
                <div className="absolute bottom-4 right-4 w-16 h-16 border border-nova/30 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container-cosmic">
          <div className="section-header">
            <span className="level-badge mb-4">Quest Guide</span>
            <h2 className="text-white">
              How to <span className="text-gradient-cosmic">Conquer</span>
            </h2>
            <p className="text-plasma-muted">Your path to gaming glory in 4 simple steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '🎯', title: 'Choose Quest', desc: 'Select your mission and time slot' },
              { step: '02', icon: '⚔️', title: 'Customize', desc: 'Add power-ups and enhancements' },
              { step: '03', icon: '💎', title: 'Secure Loot', desc: 'Complete payment to lock in quest' },
              { step: '04', icon: '🏆', title: 'Victory', desc: 'We arrive and the adventure begins!' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 rounded-xl glass-panel flex items-center justify-center text-3xl">
                    {item.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-xs font-bold text-cosmic-black">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-plasma-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-pulsar/20 to-transparent rounded-full" />
        </div>

        <div className="container-cosmic relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to <span className="text-gradient-cosmic">Embark</span>?
          </h2>
          <p className="text-plasma-muted mb-8 max-w-2xl mx-auto">
            Your legendary quest awaits. Book your mobile gaming adventure today
            and create memories that will echo through the ages.
          </p>
          <Link href="/book" className="btn-cosmic text-lg px-12 py-4">
            ⚡ Start Your Quest Now
          </Link>
        </div>
      </section>
    </>
  );
}

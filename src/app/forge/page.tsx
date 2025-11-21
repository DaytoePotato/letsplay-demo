'use client';

import { useState } from 'react';
import Link from 'next/link';

// Equipment available
const equipment = [
  { id: 'ps5', name: 'PlayStation 5', icon: '🎮', category: 'console' },
  { id: 'xbox', name: 'Xbox Series X', icon: '🎮', category: 'console' },
  { id: 'switch', name: 'Nintendo Switch', icon: '🕹️', category: 'console' },
  { id: 'vr', name: 'VR Headset', icon: '🥽', category: 'tech' },
  { id: 'racing', name: 'Racing Wheels', icon: '🏎️', category: 'peripheral' },
  { id: 'arcade', name: 'Arcade Sticks', icon: '🕹️', category: 'peripheral' },
];

// Game genres
const genres = [
  { id: 'sports', name: 'Sports', icon: '⚽', games: ['FIFA 24', 'Madden 24', 'NBA 2K24', 'MLB The Show'] },
  { id: 'racing', name: 'Racing', icon: '🏎️', games: ['Mario Kart 8', 'Forza Horizon 5', 'Gran Turismo 7'] },
  { id: 'action', name: 'Action/Battle', icon: '⚔️', games: ['Fortnite', 'Call of Duty', 'Apex Legends', 'Minecraft'] },
  { id: 'party', name: 'Party Games', icon: '🎉', games: ['Super Smash Bros', 'Mario Party', 'Overcooked', 'Gang Beasts'] },
  { id: 'adventure', name: 'Adventure', icon: '🗺️', games: ['Zelda', 'Spider-Man 2', 'Hogwarts Legacy'] },
  { id: 'fighting', name: 'Fighting', icon: '🥊', games: ['Street Fighter 6', 'Mortal Kombat 1', 'Tekken 8'] },
];

// Event types
const eventTypes = [
  { id: 'birthday', name: 'Birthday Party', icon: '🎂', desc: 'The classic celebration' },
  { id: 'graduation', name: 'Graduation', icon: '🎓', desc: 'Celebrate achievements' },
  { id: 'corporate', name: 'Corporate Event', icon: '💼', desc: 'Team building & fun' },
  { id: 'school', name: 'School Event', icon: '🏫', desc: 'Fundraisers & rewards' },
  { id: 'church', name: 'Church/Community', icon: '⛪', desc: 'Gatherings & festivals' },
  { id: 'tournament', name: 'Tournament', icon: '🏆', desc: 'Competitive gaming' },
  { id: 'block', name: 'Block Party', icon: '🏘️', desc: 'Neighborhood events' },
  { id: 'other', name: 'Other', icon: '✨', desc: 'Custom events' },
];

export default function ForgeRealm() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState(20);
  const [duration, setDuration] = useState(4);

  const toggleGenre = (genreId: string) => {
    setSelectedGenres(prev =>
      prev.includes(genreId)
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
  };

  // Calculate recommended package
  const getRecommendedPackage = () => {
    if (duration <= 2) return { name: 'Jump Start', price: 400 };
    if (duration <= 3) return { name: 'Power Play', price: 500 };
    if (duration <= 4) return { name: 'Pixel Prestige', price: 600 };
    if (duration <= 5) return { name: 'Mini Marathon', price: 700 };
    if (duration <= 6) return { name: 'Elite Player', price: 800 };
    if (duration <= 7) return { name: 'Ultimate Gamer', price: 900 };
    return { name: 'All Day Play', price: 1000 };
  };

  const recommended = getRecommendedPackage();

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="section-header">
          <span className="level-badge mb-4">Custom Builder</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Forge <span className="text-gradient-cosmic">Realm</span>
          </h1>
          <p className="text-plasma-muted max-w-2xl mx-auto">
            Craft your perfect gaming experience. Select your event type, choose
            your games, and forge a legendary quest.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Builder Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Event Type */}
            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-cosmic-black font-bold text-sm">
                  1
                </span>
                <h2 className="font-display font-bold text-white">Select Event Type</h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {eventTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-lg text-center transition-all ${
                      selectedType === type.id
                        ? 'bg-gradient-to-br from-pulsar/20 to-nova/20 border border-pulsar'
                        : 'glass-panel hover:border-pulsar/50'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{type.icon}</span>
                    <p className="text-sm font-semibold text-white">{type.name}</p>
                    <p className="text-xs text-plasma-muted">{type.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Guest Count & Duration */}
            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-cosmic-black font-bold text-sm">
                  2
                </span>
                <h2 className="font-display font-bold text-white">Party Details</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-plasma-muted mb-3">
                    Expected Guests: <span className="text-pulsar font-bold">{guestCount}</span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    className="w-full accent-pulsar"
                  />
                  <div className="flex justify-between text-xs text-plasma-muted mt-1">
                    <span>5</span>
                    <span>24 (optimal)</span>
                    <span>50+</span>
                  </div>
                  {guestCount > 24 && (
                    <p className="text-xs text-nova mt-2">
                      * Multiple sessions recommended for 24+ guests
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-plasma-muted mb-3">
                    Duration: <span className="text-pulsar font-bold">{duration} hours</span>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="8"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full accent-pulsar"
                  />
                  <div className="flex justify-between text-xs text-plasma-muted mt-1">
                    <span>2 hrs</span>
                    <span>5 hrs</span>
                    <span>8 hrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Game Preferences */}
            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-cosmic-black font-bold text-sm">
                  3
                </span>
                <h2 className="font-display font-bold text-white">Game Preferences</h2>
              </div>

              <p className="text-sm text-plasma-muted mb-4">
                Select your favorite genres (we&apos;ll bring the best games!)
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    onClick={() => toggleGenre(genre.id)}
                    className={`p-4 rounded-lg text-left transition-all ${
                      selectedGenres.includes(genre.id)
                        ? 'bg-gradient-to-br from-pulsar/20 to-nova/20 border border-pulsar'
                        : 'glass-panel hover:border-pulsar/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{genre.icon}</span>
                      <span className="font-semibold text-white">{genre.name}</span>
                    </div>
                    <p className="text-xs text-plasma-muted">
                      {genre.games.slice(0, 2).join(', ')}...
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Equipment Preview */}
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-display font-bold text-white mb-4">
                Available Equipment
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {equipment.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg bg-cosmic-deep text-center"
                  >
                    <span className="text-2xl mb-1 block">{item.icon}</span>
                    <p className="text-xs text-plasma-muted">{item.name}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-plasma-muted text-center mt-4">
                All equipment included with every package
              </p>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-panel rounded-xl p-6 sticky top-24">
              <h3 className="font-display font-bold text-white mb-4">Quest Summary</h3>

              {/* Event Type */}
              <div className="mb-4 pb-4 border-b border-white/10">
                <p className="text-sm text-plasma-muted">Event Type</p>
                <p className="font-semibold text-white">
                  {selectedType
                    ? eventTypes.find(t => t.id === selectedType)?.name
                    : 'Not selected'}
                </p>
              </div>

              {/* Details */}
              <div className="mb-4 pb-4 border-b border-white/10">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-plasma-muted">Guests</span>
                  <span className="text-white">{guestCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-plasma-muted">Duration</span>
                  <span className="text-white">{duration} hours</span>
                </div>
              </div>

              {/* Game Genres */}
              {selectedGenres.length > 0 && (
                <div className="mb-4 pb-4 border-b border-white/10">
                  <p className="text-sm text-plasma-muted mb-2">Game Genres</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedGenres.map(genreId => {
                      const genre = genres.find(g => g.id === genreId);
                      return genre ? (
                        <span key={genreId} className="level-badge text-xs">
                          {genre.icon} {genre.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

              {/* Recommended Package */}
              <div className="p-4 rounded-lg bg-gradient-to-br from-pulsar/10 to-nova/10 border border-pulsar/30 mb-4">
                <p className="text-xs text-plasma-muted mb-1">Recommended Package</p>
                <p className="font-display font-bold text-gradient-cosmic text-xl">
                  {recommended.name}
                </p>
                <p className="text-2xl font-display font-bold text-energy">
                  ${recommended.price}
                </p>
              </div>

              {/* CTA */}
              <Link
                href={`/book?package=${recommended.name.toLowerCase().replace(' ', '-')}&hours=${duration}`}
                className="btn-cosmic w-full text-center block mb-3"
              >
                ⚡ Book This Quest
              </Link>

              <Link
                href="/quests"
                className="btn-portal w-full text-center block text-sm"
              >
                View All Packages
              </Link>

              {/* Help */}
              <p className="text-xs text-plasma-muted text-center mt-4">
                Need help planning?{' '}
                <Link href="/nexus" className="text-pulsar hover:text-nova">
                  Contact us
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Popular Configurations */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-center mb-8">
            Popular <span className="text-gradient-cosmic">Configurations</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🎂</span>
                <div>
                  <h4 className="font-display font-bold text-white">Kids Birthday</h4>
                  <p className="text-xs text-plasma-muted">Ages 6-12</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-plasma-muted mb-4">
                <li>✓ 3-4 hours recommended</li>
                <li>✓ Mario Kart, Minecraft, Fortnite</li>
                <li>✓ Party games focus</li>
                <li>✓ Age-appropriate content</li>
              </ul>
              <Link href="/book?package=pixel-prestige" className="btn-portal w-full text-center block text-sm">
                Start from $600
              </Link>
            </div>

            <div className="glass-panel rounded-xl p-6 border-pulsar/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🎮</span>
                <div>
                  <h4 className="font-display font-bold text-white">Teen Gaming Party</h4>
                  <p className="text-xs text-plasma-muted">Ages 13-17</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-plasma-muted mb-4">
                <li>✓ 4-6 hours recommended</li>
                <li>✓ Fortnite, Call of Duty, FIFA</li>
                <li>✓ Tournament mode</li>
                <li>✓ VR experience add-on</li>
              </ul>
              <Link href="/book?package=elite-player" className="btn-cosmic w-full text-center block text-sm">
                Start from $800
              </Link>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">💼</span>
                <div>
                  <h4 className="font-display font-bold text-white">Corporate Event</h4>
                  <p className="text-xs text-plasma-muted">Team Building</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-plasma-muted mb-4">
                <li>✓ 2-4 hours flexible</li>
                <li>✓ Sports & racing games</li>
                <li>✓ Multi-session available</li>
                <li>✓ Invoice billing</li>
              </ul>
              <Link href="/nexus" className="btn-portal w-full text-center block text-sm">
                Get Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

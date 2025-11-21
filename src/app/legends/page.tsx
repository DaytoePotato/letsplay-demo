'use client';

import { useState } from 'react';
import Link from 'next/link';

// Testimonials data
const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    title: 'Birthday Quest Champion',
    avatar: 'S',
    rating: 5,
    event: "Son's 10th Birthday",
    text: "Absolutely incredible experience! The kids were blown away by the gaming truck. Everything was professional, on-time, and exceeded our expectations. The staff was amazing with the kids. Will definitely book again!",
    date: '2024-10-15',
    verified: true,
    tier: 'legendary',
  },
  {
    id: 2,
    name: 'Michael R.',
    title: 'Corporate Raid Master',
    avatar: 'M',
    rating: 5,
    event: 'Company Team Building',
    text: "Perfect for our tech company team building event. 24 employees had a blast competing in tournaments. Great setup, excellent equipment, and the competitive atmosphere boosted team morale significantly.",
    date: '2024-09-28',
    verified: true,
    tier: 'gold',
  },
  {
    id: 3,
    name: 'Jennifer L.',
    title: 'Party Conqueror',
    avatar: 'J',
    rating: 5,
    event: 'Graduation Party',
    text: "Made my daughter's graduation party unforgettable. The VR experience was a huge hit! Everyone from kids to adults had an amazing time. Worth every penny.",
    date: '2024-09-15',
    verified: true,
    tier: 'gold',
  },
  {
    id: 4,
    name: 'David K.',
    title: 'Event Specialist',
    avatar: 'D',
    rating: 5,
    event: 'Church Festival',
    text: "We've hired Let's Play three times now for our church festivals. They're reliable, family-friendly, and always a crowd favorite. The kids line up every time!",
    date: '2024-08-20',
    verified: true,
    tier: 'legendary',
  },
  {
    id: 5,
    name: 'Amanda T.',
    title: 'Celebration Hero',
    avatar: 'A',
    rating: 5,
    event: 'Sweet 16',
    text: "The LED lights and fog machine created such a cool atmosphere. My daughter and her friends had the best time. The game selection was perfect for teenagers.",
    date: '2024-08-05',
    verified: true,
    tier: 'silver',
  },
  {
    id: 6,
    name: 'Carlos G.',
    title: 'Tournament Director',
    avatar: 'C',
    rating: 5,
    event: 'Neighborhood Tournament',
    text: "Organized a Fortnite tournament for the neighborhood kids. Let's Play handled everything professionally. The bracket system worked great and kids loved the competitive setup.",
    date: '2024-07-22',
    verified: true,
    tier: 'gold',
  },
  {
    id: 7,
    name: 'Lisa W.',
    title: 'School Event Planner',
    avatar: 'L',
    rating: 5,
    event: 'End of Year Celebration',
    text: "Our school hired them for our end-of-year bash. 150+ students and they handled it flawlessly. Multiple sessions, perfect timing, and the kids still talk about it!",
    date: '2024-06-15',
    verified: true,
    tier: 'legendary',
  },
  {
    id: 8,
    name: 'Robert P.',
    title: 'Dad of the Year',
    avatar: 'R',
    rating: 5,
    event: "Twins' Birthday",
    text: "Having twins means double the chaos, but Let's Play made it easy. Both kids got quality gaming time and everyone went home happy. Lifesaver!",
    date: '2024-06-01',
    verified: true,
    tier: 'silver',
  },
];

// Stats
const stats = [
  { label: 'Total Reviews', value: '500+', icon: '⭐' },
  { label: 'Average Rating', value: '5.0', icon: '🏆' },
  { label: 'Repeat Customers', value: '73%', icon: '🔄' },
  { label: 'Would Recommend', value: '100%', icon: '❤️' },
];

export default function HallOfLegends() {
  const [filter, setFilter] = useState<'all' | 'legendary' | 'gold' | 'silver'>('all');

  const filteredTestimonials = filter === 'all'
    ? testimonials
    : testimonials.filter(t => t.tier === filter);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'legendary': return 'from-pulsar to-nova';
      case 'gold': return 'from-yellow-400 to-amber-500';
      case 'silver': return 'from-gray-300 to-gray-400';
      default: return 'from-pulsar to-nova';
    }
  };

  const getTierBorder = (tier: string) => {
    switch (tier) {
      case 'legendary': return 'border-nova/50 ring-2 ring-nova/20';
      case 'gold': return 'border-yellow-400/30';
      default: return 'border-pulsar/20';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="section-header">
          <span className="level-badge mb-4">Hero Testimonials</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Hall of <span className="text-gradient-cosmic">Legends</span>
          </h1>
          <p className="text-plasma-muted max-w-2xl mx-auto">
            Words from heroes who&apos;ve completed their quests. Real stories from
            real adventurers in the gaming metaverse.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-2xl font-display font-bold text-gradient-cosmic">{stat.value}</p>
              <p className="text-xs text-plasma-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex justify-center gap-2 mb-8">
          {(['all', 'legendary', 'gold', 'silver'] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => setFilter(tier)}
              className={`px-4 py-2 rounded-lg font-display text-sm uppercase transition-all ${
                filter === tier
                  ? 'bg-gradient-to-r from-pulsar to-nova text-cosmic-black'
                  : 'glass-panel text-plasma-muted hover:text-pulsar'
              }`}
            >
              {tier === 'all' ? '🌟 All' : `${tier === 'legendary' ? '⭐' : '🏅'} ${tier}`}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`glass-panel rounded-xl p-6 ${getTierBorder(testimonial.tier)} relative`}
            >
              {/* Tier Badge */}
              {testimonial.tier === 'legendary' && (
                <div className="absolute -top-3 left-6 px-3 py-1 bg-gradient-to-r from-pulsar to-nova rounded-full text-xs font-bold text-cosmic-black">
                  LEGENDARY
                </div>
              )}

              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getTierColor(testimonial.tier)} flex items-center justify-center shrink-0`}>
                  <span className="font-bold text-cosmic-black">{testimonial.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-white">{testimonial.name}</h3>
                    {testimonial.verified && (
                      <span className="text-energy text-sm" title="Verified">✓</span>
                    )}
                  </div>
                  <p className="text-xs text-pulsar">{testimonial.title}</p>
                </div>
                <div className="text-right">
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-xs text-plasma-muted">{testimonial.event}</p>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-plasma-muted text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs text-plasma-muted/70">
                <span>
                  {new Date(testimonial.date).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className="level-badge text-xs">
                  {testimonial.tier.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Leave Review CTA */}
        <div className="glass-panel rounded-xl p-8 text-center mb-16">
          <h3 className="font-display font-bold text-white text-xl mb-2">
            Completed a Quest?
          </h3>
          <p className="text-plasma-muted mb-6">
            Share your experience and join the Hall of Legends
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://g.page/r/review"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cosmic"
            >
              ⭐ Leave a Google Review
            </a>
            <a
              href="https://facebook.com/review"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-portal"
            >
              📘 Review on Facebook
            </a>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold mb-4">
            Ready to Become a <span className="text-gradient-cosmic">Legend</span>?
          </h2>
          <p className="text-plasma-muted mb-6">
            Join hundreds of satisfied heroes. Book your quest today.
          </p>
          <Link href="/book" className="btn-cosmic text-lg px-10 py-4">
            ⚡ Start Your Quest
          </Link>
        </div>
      </div>
    </div>
  );
}

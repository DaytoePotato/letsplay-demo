'use client';

import { useState } from 'react';
import Image from 'next/image';

// Gallery items (placeholder data)
const galleryItems = [
  {
    id: 1,
    title: 'Epic Birthday Quest',
    category: 'birthday',
    description: 'Level 10 celebration with 20 heroes',
    image: '/gallery/event-1.jpg',
    likes: 142,
  },
  {
    id: 2,
    title: 'Corporate Team Building',
    category: 'corporate',
    description: 'Tech company gaming tournament',
    image: '/gallery/event-2.jpg',
    likes: 89,
  },
  {
    id: 3,
    title: 'School Fundraiser',
    category: 'school',
    description: 'Elementary school gaming marathon',
    image: '/gallery/event-3.jpg',
    likes: 234,
  },
  {
    id: 4,
    title: 'Graduation Party',
    category: 'party',
    description: 'Class of 2024 celebration',
    image: '/gallery/event-4.jpg',
    likes: 167,
  },
  {
    id: 5,
    title: 'Championship Tournament',
    category: 'tournament',
    description: 'Fortnite finals with 24 players',
    image: '/gallery/event-5.jpg',
    likes: 312,
  },
  {
    id: 6,
    title: 'Summer Camp Special',
    category: 'school',
    description: 'Week-long gaming adventure',
    image: '/gallery/event-6.jpg',
    likes: 198,
  },
  {
    id: 7,
    title: 'Sweet 16 Quest',
    category: 'birthday',
    description: 'VIP gaming experience',
    image: '/gallery/event-7.jpg',
    likes: 276,
  },
  {
    id: 8,
    title: 'Holiday Party',
    category: 'party',
    description: 'Christmas gaming spectacular',
    image: '/gallery/event-8.jpg',
    likes: 145,
  },
  {
    id: 9,
    title: 'Neighborhood Block Party',
    category: 'party',
    description: 'Community gaming event',
    image: '/gallery/event-9.jpg',
    likes: 203,
  },
];

const categories = [
  { id: 'all', label: 'All Memories', icon: '🌟' },
  { id: 'birthday', label: 'Birthday Quests', icon: '🎂' },
  { id: 'party', label: 'Epic Parties', icon: '🎉' },
  { id: 'corporate', label: 'Corporate Raids', icon: '💼' },
  { id: 'school', label: 'School Events', icon: '🏫' },
  { id: 'tournament', label: 'Tournaments', icon: '🏆' },
];

export default function MemoryVault() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="section-header">
          <span className="level-badge mb-4">Achievement Gallery</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Memory <span className="text-gradient-cosmic">Vault</span>
          </h1>
          <p className="text-plasma-muted max-w-2xl mx-auto">
            Legendary moments captured from past quests. Each memory represents
            a victory, a celebration, a gaming triumph.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-display text-sm transition-all flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-pulsar to-nova text-cosmic-black'
                  : 'glass-panel text-plasma-muted hover:text-pulsar'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-square rounded-xl overflow-hidden glass-panel hover:border-pulsar/50 transition-all text-left"
            >
              {/* Placeholder Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-deep to-cosmic-black flex items-center justify-center">
                <div className="text-6xl opacity-30">🎮</div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-cosmic-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform">
                <h3 className="font-display font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-plasma-muted">{item.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-nova">❤️</span>
                  <span className="text-sm text-plasma-muted">{item.likes}</span>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="level-badge text-xs">
                  {categories.find(c => c.id === item.category)?.icon}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">📭</span>
            <p className="text-plasma-muted">No memories found in this category</p>
          </div>
        )}

        {/* Upload CTA */}
        <div className="mt-16 text-center">
          <div className="glass-panel rounded-xl p-8 inline-block">
            <h3 className="font-display font-bold text-white mb-2">Share Your Quest</h3>
            <p className="text-sm text-plasma-muted mb-4">
              Had an epic event with us? Share your memories!
            </p>
            <button className="btn-portal">
              📤 Submit Photos
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-panel rounded-xl p-6 text-center">
            <p className="text-3xl font-display font-bold text-gradient-cosmic">500+</p>
            <p className="text-sm text-plasma-muted">Quests Completed</p>
          </div>
          <div className="glass-panel rounded-xl p-6 text-center">
            <p className="text-3xl font-display font-bold text-energy">10K+</p>
            <p className="text-sm text-plasma-muted">Happy Heroes</p>
          </div>
          <div className="glass-panel rounded-xl p-6 text-center">
            <p className="text-3xl font-display font-bold text-pulsar">50+</p>
            <p className="text-sm text-plasma-muted">Cities Served</p>
          </div>
          <div className="glass-panel rounded-xl p-6 text-center">
            <p className="text-3xl font-display font-bold text-nova">5.0</p>
            <p className="text-sm text-plasma-muted">Star Rating</p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cosmic-black/90"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="glass-panel rounded-xl max-w-2xl w-full p-6 animate-scale-in"
            onClick={e => e.stopPropagation()}
          >
            {/* Image Placeholder */}
            <div className="aspect-video rounded-lg bg-cosmic-deep flex items-center justify-center mb-4">
              <div className="text-center">
                <span className="text-6xl mb-2 block">🎮</span>
                <p className="text-sm text-plasma-muted">Image placeholder</p>
              </div>
            </div>

            {/* Details */}
            <h3 className="font-display font-bold text-xl text-white mb-2">
              {selectedItem.title}
            </h3>
            <p className="text-plasma-muted mb-4">{selectedItem.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-nova">❤️</span>
                <span className="text-plasma-muted">{selectedItem.likes} likes</span>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="btn-portal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface UserProfile {
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  guild: string;
  achievements: string[];
}

// Achievement definitions
const achievementDefs: Record<string, { name: string; icon: string; desc: string }> = {
  first_visit: { name: 'First Steps', icon: '🚀', desc: 'Visited the portal for the first time' },
  first_booking: { name: 'Quest Accepted', icon: '⚔️', desc: 'Completed your first booking' },
  explorer: { name: 'Explorer', icon: '🗺️', desc: 'Visited all sections of the site' },
  power_user: { name: 'Power User', icon: '💪', desc: 'Reached level 5' },
  legendary: { name: 'Legendary', icon: '⭐', desc: 'Reached level 10' },
  social_butterfly: { name: 'Social Butterfly', icon: '🦋', desc: 'Shared on social media' },
  early_bird: { name: 'Early Bird', icon: '🐦', desc: 'Booked 7+ days in advance' },
  night_owl: { name: 'Night Owl', icon: '🦉', desc: 'Booked an evening event' },
  party_master: { name: 'Party Master', icon: '🎉', desc: 'Booked 3+ events' },
  vip: { name: 'VIP Status', icon: '👑', desc: 'Spent $2000+ total' },
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(parsed);
      setEditName(parsed.name);
    }
  }, []);

  const handleSaveName = () => {
    if (profile && editName.trim()) {
      const updated = { ...profile, name: editName.trim() };
      localStorage.setItem('userProfile', JSON.stringify(updated));
      setProfile(updated);
      setIsEditing(false);
    }
  };

  const handleResetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      localStorage.removeItem('userProfile');
      window.location.reload();
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova animate-pulse" />
          <p className="text-plasma-muted">Loading profile...</p>
        </div>
      </div>
    );
  }

  const xpPercentage = (profile.xp / profile.xpToNextLevel) * 100;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="level-badge mb-4">Hero Profile</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold">
            Your <span className="text-gradient-cosmic">Journey</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="glass-panel rounded-xl p-6 text-center">
              {/* Avatar */}
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-3xl font-display font-bold text-cosmic-black">
                  {profile.name.charAt(0)}
                </div>
                <div className="absolute -bottom-2 -right-2 level-badge text-sm px-3 py-1">
                  LVL {profile.level}
                </div>
              </div>

              {/* Name */}
              {isEditing ? (
                <div className="mb-4">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="input-cosmic w-full text-center mb-2"
                    maxLength={20}
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSaveName} className="btn-cosmic text-xs flex-1">
                      Save
                    </button>
                    <button onClick={() => setIsEditing(false)} className="btn-portal text-xs flex-1">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mb-4">
                  <h2 className="font-display font-bold text-xl text-white">{profile.name}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs text-plasma-muted hover:text-pulsar transition-colors"
                  >
                    Edit Name
                  </button>
                </div>
              )}

              {/* XP Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-plasma-muted">Experience</span>
                  <span className="text-pulsar font-mono">
                    {profile.xp}/{profile.xpToNextLevel}
                  </span>
                </div>
                <div className="xp-bar">
                  <div
                    className="xp-bar-fill"
                    style={{ width: `${xpPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-plasma-muted mt-2">
                  {profile.xpToNextLevel - profile.xp} XP to Level {profile.level + 1}
                </p>
              </div>

              {/* Guild */}
              <div className="p-3 rounded-lg bg-cosmic-deep mb-4">
                <p className="text-xs text-plasma-muted">Guild</p>
                <p className="font-display font-bold text-gradient-cosmic">
                  {profile.guild === 'none' ? 'No Guild' : profile.guild}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 rounded-lg bg-cosmic-deep">
                  <p className="text-lg font-display font-bold text-pulsar">
                    {profile.achievements.length}
                  </p>
                  <p className="text-xs text-plasma-muted">Achievements</p>
                </div>
                <div className="p-2 rounded-lg bg-cosmic-deep">
                  <p className="text-lg font-display font-bold text-energy">0</p>
                  <p className="text-xs text-plasma-muted">Quests</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Achievements */}
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-display font-bold text-white mb-4">
                Achievements <span className="text-plasma-muted text-sm font-normal">
                  ({profile.achievements.length}/{Object.keys(achievementDefs).length})
                </span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(achievementDefs).map(([id, achievement]) => {
                  const unlocked = profile.achievements.includes(id);
                  return (
                    <div
                      key={id}
                      className={`p-3 rounded-lg text-center transition-all ${
                        unlocked
                          ? 'bg-gradient-to-br from-pulsar/20 to-nova/20 border border-pulsar/30'
                          : 'bg-cosmic-deep opacity-50'
                      }`}
                    >
                      <span className={`text-2xl block mb-1 ${unlocked ? '' : 'grayscale'}`}>
                        {achievement.icon}
                      </span>
                      <p className={`text-sm font-semibold ${unlocked ? 'text-white' : 'text-plasma-muted'}`}>
                        {achievement.name}
                      </p>
                      <p className="text-xs text-plasma-muted">{achievement.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Level Rewards */}
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-display font-bold text-white mb-4">Level Rewards</h3>

              <div className="space-y-3">
                {[
                  { level: 5, reward: '5% Discount Code', unlocked: profile.level >= 5 },
                  { level: 10, reward: '10% Discount Code', unlocked: profile.level >= 10 },
                  { level: 15, reward: 'Free Add-On', unlocked: profile.level >= 15 },
                  { level: 20, reward: 'VIP Status', unlocked: profile.level >= 20 },
                  { level: 25, reward: 'Free Extra Hour', unlocked: profile.level >= 25 },
                ].map((item) => (
                  <div
                    key={item.level}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      item.unlocked ? 'bg-energy/20 border border-energy/30' : 'bg-cosmic-deep'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        item.unlocked ? 'bg-energy text-cosmic-black' : 'bg-white/10 text-plasma-muted'
                      }`}>
                        {item.level}
                      </span>
                      <span className={item.unlocked ? 'text-white' : 'text-plasma-muted'}>
                        {item.reward}
                      </span>
                    </div>
                    {item.unlocked ? (
                      <span className="text-energy text-sm">✓ Unlocked</span>
                    ) : (
                      <span className="text-plasma-muted text-sm">
                        {item.level - profile.level} levels away
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book" className="btn-cosmic flex-1 text-center">
                ⚡ Start New Quest
              </Link>
              <button
                onClick={handleResetProgress}
                className="btn-portal flex-1 text-nova hover:bg-nova/20"
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

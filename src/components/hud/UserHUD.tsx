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

export function UserHUD() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      // Create default profile for new users
      const defaultProfile: UserProfile = {
        name: 'Hero',
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        guild: 'none',
        achievements: ['first_visit'],
      };
      localStorage.setItem('userProfile', JSON.stringify(defaultProfile));
      setProfile(defaultProfile);
    }

    // Award XP for visiting
    awardXP(5);
  }, []);

  const awardXP = (amount: number) => {
    setProfile(prev => {
      if (!prev) return prev;
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newXpToNext = prev.xpToNextLevel;

      // Level up check
      while (newXp >= newXpToNext) {
        newXp -= newXpToNext;
        newLevel++;
        newXpToNext = Math.floor(newXpToNext * 1.5);
      }

      const updated = {
        ...prev,
        xp: newXp,
        level: newLevel,
        xpToNextLevel: newXpToNext,
      };

      localStorage.setItem('userProfile', JSON.stringify(updated));
      return updated;
    });
  };

  if (!profile) return null;

  const xpPercentage = (profile.xp / profile.xpToNextLevel) * 100;

  return (
    <div className="fixed top-20 right-4 z-40">
      {/* Mini HUD */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="glass-panel rounded-lg p-3 flex items-center gap-3 hover:border-pulsar/50 transition-all"
      >
        {/* Avatar */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center">
            <span className="text-cosmic-black font-bold">
              {profile.name.charAt(0)}
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 level-badge text-[10px] px-1.5 py-0.5">
            {profile.level}
          </div>
        </div>

        {/* XP Bar Mini */}
        <div className="hidden sm:block w-24">
          <div className="text-xs text-plasma-muted mb-1">
            {profile.xp}/{profile.xpToNextLevel} XP
          </div>
          <div className="xp-bar h-1">
            <div
              className="xp-bar-fill"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>
      </button>

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-72 glass-panel rounded-xl p-4 animate-scale-in">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center">
              <span className="text-cosmic-black font-bold text-lg">
                {profile.name.charAt(0)}
              </span>
            </div>
            <div>
              <p className="font-display font-bold text-white">{profile.name}</p>
              <p className="text-xs text-pulsar">Level {profile.level} Hero</p>
            </div>
          </div>

          {/* XP Progress */}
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
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center p-2 rounded-lg bg-cosmic-deep">
              <p className="text-lg font-display font-bold text-gradient-cosmic">
                {profile.achievements.length}
              </p>
              <p className="text-xs text-plasma-muted">Achievements</p>
            </div>
            <div className="text-center p-2 rounded-lg bg-cosmic-deep">
              <p className="text-lg font-display font-bold text-energy">
                {profile.guild === 'none' ? '—' : profile.guild}
              </p>
              <p className="text-xs text-plasma-muted">Guild</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Link
              href="/profile"
              className="block w-full text-center btn-portal text-sm py-2"
              onClick={() => setIsExpanded(false)}
            >
              View Profile
            </Link>
            <button
              className="w-full text-sm text-plasma-muted hover:text-nova transition-colors"
              onClick={() => {
                localStorage.removeItem('userProfile');
                window.location.reload();
              }}
            >
              Reset Progress
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Portal', icon: '🌀' },
  { href: '/quests', label: 'Quest Hub', icon: '⚔️' },
  { href: '/forge', label: 'Forge', icon: '🔨' },
  { href: '/gallery', label: 'Memory Vault', icon: '📸' },
  { href: '/legends', label: 'Hall of Legends', icon: '🏆' },
  { href: '/nexus', label: 'Nexus Core', icon: '💬' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-panel py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container-cosmic">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 bg-gradient-to-br from-pulsar to-nova rounded-lg animate-glow-pulse" />
              <div className="relative w-full h-full rounded-lg bg-cosmic-black flex items-center justify-center">
                <span className="font-display font-bold text-lg text-gradient-cosmic">LP</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-lg text-white block leading-tight tracking-wider">
                LET&apos;S PLAY
              </span>
              <span className="text-xs text-pulsar uppercase tracking-[0.3em]">
                Video Games
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-plasma-muted hover:text-pulsar transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-base">{link.icon}</span>
                  {link.label}
                </span>
                <span className="absolute inset-0 bg-pulsar/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-pulsar to-nova group-hover:w-3/4 transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/book" className="btn-cosmic text-sm px-6 py-3">
              ⚡ Embark on Quest
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-pulsar transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`} />
              <span className={`w-full h-0.5 bg-pulsar transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`} />
              <span className={`w-full h-0.5 bg-pulsar transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            </div>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 glass-panel border-t border-pulsar/20 animate-slide-down">
            <div className="container-cosmic py-6">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 px-4 py-3 text-plasma-muted hover:text-pulsar hover:bg-pulsar/10 rounded-lg transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-xl">{link.icon}</span>
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/book"
                  className="btn-cosmic text-center mt-4"
                  onClick={() => setIsOpen(false)}
                >
                  ⚡ Embark on Quest
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

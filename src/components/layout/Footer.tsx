import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative bg-cosmic-black border-t border-pulsar/20 py-12">
      {/* Animated top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pulsar to-transparent" />

      <div className="container-cosmic">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pulsar to-nova flex items-center justify-center">
                <span className="font-display font-bold text-lg text-cosmic-black">LP</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block">
                  LET&apos;S PLAY
                </span>
                <span className="text-xs text-pulsar uppercase tracking-widest">
                  Video Games
                </span>
              </div>
            </Link>
            <p className="text-plasma-muted max-w-sm mb-4">
              Enter the gaming metaverse. Embark on quests, conquer parties, and create
              legendary memories with Central Texas&apos;s premier mobile gaming experience.
            </p>

            {/* Veteran Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-energy/20 border border-energy/40">
              <span className="text-energy">⭐</span>
              <span className="text-energy font-medium text-sm">Veteran-Owned Business</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Quick Warp</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/quests" className="text-plasma-muted hover:text-pulsar transition-colors">
                  Quest Hub
                </Link>
              </li>
              <li>
                <Link href="/forge" className="text-plasma-muted hover:text-pulsar transition-colors">
                  Forge Realm
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-plasma-muted hover:text-pulsar transition-colors">
                  Memory Vault
                </Link>
              </li>
              <li>
                <Link href="/legends" className="text-plasma-muted hover:text-pulsar transition-colors">
                  Hall of Legends
                </Link>
              </li>
              <li>
                <Link href="/nexus" className="text-plasma-muted hover:text-pulsar transition-colors">
                  Nexus Core
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Transmit Signal</h4>
            <ul className="space-y-3 text-sm text-plasma-muted">
              <li className="flex items-center gap-2">
                <span className="text-pulsar">📡</span>
                info@letsplayvidgames.com
              </li>
              <li className="flex items-center gap-2">
                <span className="text-pulsar">📞</span>
                (512) 555-GAME
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pulsar">📍</span>
                <span>
                  Central Texas<br />
                  Austin & Beyond
                </span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-4">
              {['Facebook', 'Instagram', 'TikTok'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-plasma-muted hover:text-pulsar hover:border-pulsar/50 transition-all"
                  aria-label={social}
                >
                  {social === 'Facebook' && '📘'}
                  {social === 'Instagram' && '📷'}
                  {social === 'TikTok' && '🎵'}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-plasma-muted">
          <p>© {new Date().getFullYear()} Let&apos;s Play Video Games. All realms reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-pulsar transition-colors">
              Privacy Protocol
            </Link>
            <Link href="/terms" className="hover:text-pulsar transition-colors">
              Terms of Quest
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

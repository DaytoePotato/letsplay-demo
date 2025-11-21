'use client';

import { useState } from 'react';
import Link from 'next/link';

// FAQ Data
const faqs = [
  {
    category: 'booking',
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 2-3 weeks in advance, especially for weekend events. Popular dates like holidays and summer weekends can book up months ahead. However, we do accommodate last-minute requests when available!',
  },
  {
    category: 'booking',
    question: 'What is the deposit and cancellation policy?',
    answer: 'A 50% deposit is required to secure your date. The remaining balance is due on the day of the event. Cancellations made 7+ days before receive a full refund. Within 7 days, the deposit is non-refundable but can be applied to a future booking.',
  },
  {
    category: 'booking',
    question: 'What areas do you serve?',
    answer: 'We serve Central Texas including Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Kyle, San Marcos, and surrounding areas. Travel fees apply for distances beyond 30 miles from Austin.',
  },
  {
    category: 'setup',
    question: 'What do you need for setup?',
    answer: 'We need a flat, level surface for the truck (driveway, parking lot, or street). Access to a standard 110V electrical outlet within 100 feet is required. We bring everything else including extension cords and setup equipment.',
  },
  {
    category: 'setup',
    question: 'How long does setup take?',
    answer: 'Setup takes approximately 30 minutes before your scheduled start time. We arrive early to ensure everything is ready when your guests arrive. Breakdown is about 15-20 minutes after your event ends.',
  },
  {
    category: 'setup',
    question: 'What if it rains?',
    answer: 'Light rain is no problem - guests stay dry inside the climate-controlled truck! For severe weather, we\'ll work with you to reschedule at no additional cost. Safety is our priority.',
  },
  {
    category: 'gaming',
    question: 'How many players can play at once?',
    answer: 'Our truck accommodates up to 24 players simultaneously across multiple gaming stations. We have 6 large-screen TVs with various consoles including PlayStation, Xbox, and Nintendo Switch.',
  },
  {
    category: 'gaming',
    question: 'What games do you have?',
    answer: 'We have 100+ games across all genres: sports (FIFA, Madden, NBA 2K), racing (Mario Kart, Forza), action (Fortnite, Call of Duty, Minecraft), party games (Super Smash Bros, Overcooked), and more. We can accommodate specific game requests!',
  },
  {
    category: 'gaming',
    question: 'Is the content age-appropriate?',
    answer: 'Absolutely! We tailor game selections to your party\'s age group. For kids\' parties, we stick to E and E10+ rated games. Just let us know your preferences when booking.',
  },
  {
    category: 'pricing',
    question: 'What\'s included in the package price?',
    answer: 'All packages include: the gaming truck, game coach/attendant, all gaming equipment and games, climate-controlled environment, and support for up to 24 players. Add-ons like VR, tournaments, and party lighting are available.',
  },
  {
    category: 'pricing',
    question: 'Do you offer discounts?',
    answer: 'Yes! We offer military/veteran discounts (10%), first responder discounts (10%), and multi-booking discounts for schools and organizations. Ask about our referral program too!',
  },
  {
    category: 'pricing',
    question: 'Are there any hidden fees?',
    answer: 'No hidden fees! Your quote includes everything. The only additions are optional add-ons you choose, travel fees if beyond 30 miles, and Texas sales tax (8.25%).',
  },
];

const categories = [
  { id: 'all', label: 'All Questions', icon: '❓' },
  { id: 'booking', label: 'Booking', icon: '📅' },
  { id: 'setup', label: 'Setup & Weather', icon: '⚙️' },
  { id: 'gaming', label: 'Gaming', icon: '🎮' },
  { id: 'pricing', label: 'Pricing', icon: '💰' },
];

export default function NexusCore() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const filteredFaqs = selectedCategory === 'all'
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    // Simulate form submission
    setTimeout(() => {
      setFormStatus('sent');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="section-header">
          <span className="level-badge mb-4">Command Center</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Nexus <span className="text-gradient-cosmic">Core</span>
          </h1>
          <p className="text-plasma-muted max-w-2xl mx-auto">
            Your direct link to mission control. Find answers, get support,
            or transmit a message to our crew.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <a
            href="tel:+15125550000"
            className="glass-panel rounded-xl p-6 text-center hover:border-pulsar/50 transition-all group"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              📞
            </div>
            <h3 className="font-display font-bold text-white mb-1">Call Us</h3>
            <p className="text-pulsar">(512) 555-GAME</p>
            <p className="text-xs text-plasma-muted mt-2">Mon-Sun 9AM-9PM</p>
          </a>

          <a
            href="mailto:info@letsplayvidgames.com"
            className="glass-panel rounded-xl p-6 text-center hover:border-pulsar/50 transition-all group"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              📧
            </div>
            <h3 className="font-display font-bold text-white mb-1">Email Us</h3>
            <p className="text-pulsar">info@letsplayvidgames.com</p>
            <p className="text-xs text-plasma-muted mt-2">Response within 24hrs</p>
          </a>

          <a
            href="https://facebook.com/letsplayvidgames"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel rounded-xl p-6 text-center hover:border-pulsar/50 transition-all group"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              💬
            </div>
            <h3 className="font-display font-bold text-white mb-1">Message Us</h3>
            <p className="text-pulsar">Facebook Messenger</p>
            <p className="text-xs text-plasma-muted mt-2">Quick responses</p>
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <div>
            <h2 className="text-2xl font-display font-bold mb-6">
              <span className="text-gradient-cosmic">FAQ</span> Database
            </h2>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1.5 ${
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

            {/* FAQ Accordion */}
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="glass-panel rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full p-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                  >
                    <span className="font-semibold text-white pr-4">{faq.question}</span>
                    <span className={`text-pulsar transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}>
                      ▼
                    </span>
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4 text-sm text-plasma-muted border-t border-white/10 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-display font-bold mb-6">
              <span className="text-gradient-cosmic">Transmit</span> Message
            </h2>

            <form onSubmit={handleSubmit} className="glass-panel rounded-xl p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Hero name"
                    className="input-cosmic w-full"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="email@example.com"
                      className="input-cosmic w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-plasma-muted mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="(512) 555-0000"
                      className="input-cosmic w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="input-cosmic w-full"
                    required
                  >
                    <option value="">Select a topic</option>
                    <option value="booking">Booking Inquiry</option>
                    <option value="quote">Request a Quote</option>
                    <option value="availability">Check Availability</option>
                    <option value="corporate">Corporate/School Event</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us about your quest..."
                    className="input-cosmic w-full h-32 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className={`btn-cosmic w-full ${formStatus === 'sending' ? 'opacity-50' : ''}`}
                >
                  {formStatus === 'sending' ? (
                    '⏳ Transmitting...'
                  ) : formStatus === 'sent' ? (
                    '✓ Message Sent!'
                  ) : (
                    '⚡ Send Transmission'
                  )}
                </button>

                {formStatus === 'sent' && (
                  <p className="text-energy text-sm text-center">
                    Message received! We&apos;ll respond within 24 hours.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Service Area Map Placeholder */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-center mb-6">
            Service <span className="text-gradient-cosmic">Territory</span>
          </h2>
          <div className="glass-panel rounded-xl p-8">
            <div className="aspect-video rounded-lg bg-cosmic-deep flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🗺️</span>
                <p className="text-plasma-muted">Interactive Service Map</p>
                <p className="text-xs text-plasma-muted/70 mt-2">Coming Soon</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-6 text-center">
              <div className="p-3 rounded-lg bg-cosmic-deep">
                <p className="text-energy font-bold">Zone 1: 0-30 mi</p>
                <p className="text-sm text-plasma-muted">FREE Travel</p>
              </div>
              <div className="p-3 rounded-lg bg-cosmic-deep">
                <p className="text-pulsar font-bold">Zone 2: 31-50 mi</p>
                <p className="text-sm text-plasma-muted">+$75 Travel Fee</p>
              </div>
              <div className="p-3 rounded-lg bg-cosmic-deep">
                <p className="text-nova font-bold">Zone 3: 51-75 mi</p>
                <p className="text-sm text-plasma-muted">+$125 Travel Fee</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-display font-bold mb-4">
            Ready to <span className="text-gradient-cosmic">Begin</span>?
          </h2>
          <p className="text-plasma-muted mb-6">
            Skip the questions and start your quest now!
          </p>
          <Link href="/book" className="btn-cosmic text-lg px-10 py-4">
            ⚡ Book Your Quest
          </Link>
        </div>
      </div>
    </div>
  );
}

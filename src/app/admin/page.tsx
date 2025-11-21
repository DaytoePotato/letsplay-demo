'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Mock data for dashboard
const mockBookings = [
  { id: 'BK001', customer: 'Sarah Mitchell', package: 'Elite Player', date: '2024-11-25', time: '14:00', status: 'confirmed', amount: 875 },
  { id: 'BK002', customer: 'Michael Roberts', package: 'Power Play', date: '2024-11-26', time: '10:00', status: 'pending', amount: 541 },
  { id: 'BK003', customer: 'Jennifer Lee', package: 'All Day Play', date: '2024-11-27', time: '09:00', status: 'confirmed', amount: 1163 },
  { id: 'BK004', customer: 'David Kim', package: 'Pixel Prestige', date: '2024-11-28', time: '16:00', status: 'pending', amount: 650 },
  { id: 'BK005', customer: 'Amanda Torres', package: 'Mini Marathon', date: '2024-11-30', time: '12:00', status: 'confirmed', amount: 758 },
];

const mockStats = {
  totalBookings: 47,
  thisMonth: 12,
  revenue: 15420,
  avgRating: 5.0,
  upcomingEvents: 8,
  pendingPayments: 3,
};

export default function AdminSanctum() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'calendar' | 'settings'>('overview');

  // Check auth on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Demo credentials check
    if (loginData.email === 'admin@letsplay.com' && loginData.password === 'admin123') {
      localStorage.setItem('adminToken', 'demo-jwt-token');
      setIsAuthenticated(true);
    } else {
      setLoginError('Invalid credentials. Demo: admin@letsplay.com / admin123');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pulsar to-nova animate-pulse" />
          <p className="text-plasma-muted">Loading Sanctum...</p>
        </div>
      </div>
    );
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-20">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-gradient-to-br from-pulsar to-nova flex items-center justify-center">
              <span className="text-3xl">🔐</span>
            </div>
            <h1 className="text-3xl font-display font-bold mb-2">
              Admin <span className="text-gradient-cosmic">Sanctum</span>
            </h1>
            <p className="text-plasma-muted text-sm">
              Authorized personnel only
            </p>
          </div>

          <form onSubmit={handleLogin} className="glass-panel rounded-xl p-6">
            {loginError && (
              <div className="mb-4 p-3 rounded-lg bg-nova/20 border border-nova/50 text-sm text-nova">
                {loginError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-plasma-muted mb-2">Email</label>
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="admin@letsplay.com"
                  className="input-cosmic w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-plasma-muted mb-2">Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  className="input-cosmic w-full"
                  required
                />
              </div>
              <button type="submit" className="btn-cosmic w-full">
                ⚡ Access Sanctum
              </button>
            </div>

            <p className="text-xs text-plasma-muted text-center mt-4">
              Demo: admin@letsplay.com / admin123
            </p>
          </form>

          <div className="text-center mt-6">
            <Link href="/" className="text-sm text-plasma-muted hover:text-pulsar transition-colors">
              ← Return to Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container-cosmic">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">
              Admin <span className="text-gradient-cosmic">Sanctum</span>
            </h1>
            <p className="text-plasma-muted">Welcome back, Commander</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="level-badge">
              <span className="w-2 h-2 rounded-full bg-energy animate-pulse" />
              System Online
            </span>
            <button
              onClick={handleLogout}
              className="btn-portal text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'bookings', label: 'Bookings', icon: '📅' },
            { id: 'calendar', label: 'Calendar', icon: '🗓️' },
            { id: 'settings', label: 'Settings', icon: '⚙️' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-lg font-display text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-pulsar to-nova text-cosmic-black'
                  : 'glass-panel text-plasma-muted hover:text-pulsar'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">Total Bookings</p>
                <p className="text-2xl font-display font-bold text-gradient-cosmic">{mockStats.totalBookings}</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">This Month</p>
                <p className="text-2xl font-display font-bold text-pulsar">{mockStats.thisMonth}</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">Revenue</p>
                <p className="text-2xl font-display font-bold text-energy">${mockStats.revenue.toLocaleString()}</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">Avg Rating</p>
                <p className="text-2xl font-display font-bold text-yellow-400">{mockStats.avgRating} ★</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">Upcoming</p>
                <p className="text-2xl font-display font-bold text-nova">{mockStats.upcomingEvents}</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-xs text-plasma-muted mb-1">Pending</p>
                <p className="text-2xl font-display font-bold text-amber-500">{mockStats.pendingPayments}</p>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="glass-panel rounded-xl p-6 mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display font-bold text-white">Recent Bookings</h2>
                <button
                  onClick={() => setActiveTab('bookings')}
                  className="text-sm text-pulsar hover:text-nova transition-colors"
                >
                  View All →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 text-plasma-muted font-normal">ID</th>
                      <th className="text-left py-3 text-plasma-muted font-normal">Customer</th>
                      <th className="text-left py-3 text-plasma-muted font-normal">Package</th>
                      <th className="text-left py-3 text-plasma-muted font-normal">Date</th>
                      <th className="text-left py-3 text-plasma-muted font-normal">Status</th>
                      <th className="text-right py-3 text-plasma-muted font-normal">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockBookings.slice(0, 5).map((booking) => (
                      <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-3 text-pulsar font-mono">{booking.id}</td>
                        <td className="py-3 text-white">{booking.customer}</td>
                        <td className="py-3 text-plasma-muted">{booking.package}</td>
                        <td className="py-3 text-plasma-muted">{booking.date}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            booking.status === 'confirmed'
                              ? 'bg-energy/20 text-energy'
                              : 'bg-amber-500/20 text-amber-500'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3 text-right text-white font-mono">${booking.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              <button className="glass-panel rounded-xl p-6 text-left hover:border-pulsar/50 transition-all group">
                <span className="text-3xl mb-3 block">➕</span>
                <h3 className="font-display font-bold text-white group-hover:text-pulsar transition-colors">New Booking</h3>
                <p className="text-sm text-plasma-muted">Create manual booking</p>
              </button>
              <button className="glass-panel rounded-xl p-6 text-left hover:border-pulsar/50 transition-all group">
                <span className="text-3xl mb-3 block">📧</span>
                <h3 className="font-display font-bold text-white group-hover:text-pulsar transition-colors">Send Invoice</h3>
                <p className="text-sm text-plasma-muted">Bill a customer</p>
              </button>
              <button className="glass-panel rounded-xl p-6 text-left hover:border-pulsar/50 transition-all group">
                <span className="text-3xl mb-3 block">📊</span>
                <h3 className="font-display font-bold text-white group-hover:text-pulsar transition-colors">View Reports</h3>
                <p className="text-sm text-plasma-muted">Analytics & insights</p>
              </button>
            </div>
          </>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="glass-panel rounded-xl p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <h2 className="font-display font-bold text-white">All Bookings</h2>
              <div className="flex gap-2">
                <select className="input-cosmic text-sm">
                  <option>All Status</option>
                  <option>Confirmed</option>
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
                <input
                  type="search"
                  placeholder="Search..."
                  className="input-cosmic text-sm"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-plasma-muted font-normal">ID</th>
                    <th className="text-left py-3 text-plasma-muted font-normal">Customer</th>
                    <th className="text-left py-3 text-plasma-muted font-normal">Package</th>
                    <th className="text-left py-3 text-plasma-muted font-normal">Date</th>
                    <th className="text-left py-3 text-plasma-muted font-normal">Time</th>
                    <th className="text-left py-3 text-plasma-muted font-normal">Status</th>
                    <th className="text-right py-3 text-plasma-muted font-normal">Amount</th>
                    <th className="text-right py-3 text-plasma-muted font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 text-pulsar font-mono">{booking.id}</td>
                      <td className="py-3 text-white">{booking.customer}</td>
                      <td className="py-3 text-plasma-muted">{booking.package}</td>
                      <td className="py-3 text-plasma-muted">{booking.date}</td>
                      <td className="py-3 text-plasma-muted">{booking.time}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          booking.status === 'confirmed'
                            ? 'bg-energy/20 text-energy'
                            : 'bg-amber-500/20 text-amber-500'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3 text-right text-white font-mono">${booking.amount}</td>
                      <td className="py-3 text-right">
                        <button className="text-pulsar hover:text-nova transition-colors text-xs">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Calendar Tab */}
        {activeTab === 'calendar' && (
          <div className="glass-panel rounded-xl p-6">
            <h2 className="font-display font-bold text-white mb-4">Event Calendar</h2>
            <div className="aspect-video rounded-lg bg-cosmic-deep flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-4 block">📅</span>
                <p className="text-plasma-muted">Interactive Calendar</p>
                <p className="text-xs text-plasma-muted/70 mt-2">Coming Soon - Full calendar integration</p>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-display font-bold text-white mb-4">Business Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Business Name</label>
                  <input
                    type="text"
                    defaultValue="Let's Play Video Games"
                    className="input-cosmic w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Contact Email</label>
                  <input
                    type="email"
                    defaultValue="info@letsplayvidgames.com"
                    className="input-cosmic w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm text-plasma-muted mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue="(512) 555-GAME"
                    className="input-cosmic w-full"
                  />
                </div>
                <button className="btn-portal w-full">Save Changes</button>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-display font-bold text-white mb-4">Integrations</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-cosmic-deep">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💳</span>
                    <div>
                      <p className="font-semibold text-white">Square Payments</p>
                      <p className="text-xs text-plasma-muted">Payment processing</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded text-xs bg-amber-500/20 text-amber-500">
                    Configure
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-cosmic-deep">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-semibold text-white">Email Notifications</p>
                      <p className="text-xs text-plasma-muted">Auto-send confirmations</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded text-xs bg-energy/20 text-energy">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-cosmic-deep">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-semibold text-white">SMS Reminders</p>
                      <p className="text-xs text-plasma-muted">Twilio integration</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded text-xs bg-amber-500/20 text-amber-500">
                    Configure
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

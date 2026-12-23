import fs from 'fs';

fs.writeFileSync('src/views/SettingsView.jsx', `import React, { useState } from 'react';
import { 
  Globe, 
  Bell, 
  Shield, 
  Palette, 
  Plug, 
  CreditCard, 
  Check, 
  Key, 
  Send, 
  QrCode, 
  Calendar, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsView = () => {
  const { addToast } = useApp();
  const [activeTab, setActiveTab] = useState('general');

  // General Settings State
  const [hotelName, setHotelName] = useState('MGM Hotel & Resort');
  const [address, setAddress] = useState('Norodom Blvd, Phnom Penh, Cambodia');
  const [phone, setPhone] = useState('+855 23 456 789');
  const [email, setEmail] = useState('info@mgm-hotel.kh');
  const [website, setWebsite] = useState('www.mgm-hotel.kh');

  // Notifications State
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [telegramBotNotifs, setTelegramBotNotifs] = useState(true);

  // Security State
  const [currentPassword, setCurrentPassword] = useState('password123');
  const [newPassword, setNewPassword] = useState('');

  // Appearance State
  const [darkMode, setDarkMode] = useState(true);
  const [accentColor, setAccentColor] = useState('#00E599');

  // Integrations State
  const [telegramConnected, setTelegramConnected] = useState(true);
  const [khqrConnected, setKhqrConnected] = useState(true);
  const [calendarConnected, setCalendarConnected] = useState(false);

  const navItems = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  const handleGeneralSave = (e) => {
    e.preventDefault();
    addToast('Settings Saved', 'Property Information updated successfully.', 'success');
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (!newPassword.trim()) {
      alert('Please enter a new password');
      return;
    }
    setCurrentPassword(newPassword);
    setNewPassword('');
    addToast('Password Updated', 'Security credentials updated safely.', 'success');
  };

  const colors = [
    { name: 'Emerald', hex: '#00E599', bgClass: 'bg-[#00E599]' },
    { name: 'Blue', hex: '#3B82F6', bgClass: 'bg-[#3B82F6]' },
    { name: 'Purple', hex: '#A855F7', bgClass: 'bg-[#A855F7]' },
    { name: 'Amber', hex: '#F59E0B', bgClass: 'bg-[#F59E0B]' },
    { name: 'Red', hex: '#EF4444', bgClass: 'bg-[#EF4444]' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-xs text-gray-400 mt-1">System configuration & preferences</p>
      </div>

      {/* 2-Column Settings Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left Sub-Nav List */}
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={\`w-full px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-3 transition-all text-left \${
                  isActive
                    ? 'bg-[#0E2D22] text-[#00E599] border border-[#14563E] shadow-glow-brand-sm font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-[#12181B]'
                }\`}
              >
                <Icon className={\`w-4 h-4 \${isActive ? 'text-[#00E599]' : 'text-gray-500'}\`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Content Area */}
        <div className="md:col-span-3">
          {/* 1. GENERAL TAB */}
          {activeTab === 'general' && (
            <form onSubmit={handleGeneralSave} className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-5 animate-in fade-in">
              <div>
                <h2 className="text-sm font-bold text-white">Property Information</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    HOTEL NAME
                  </label>
                  <input
                    type="text"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    ADDRESS
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    PHONE
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    WEBSITE
                  </label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          )}

          {/* 2. NOTIFICATIONS TAB (Matching Image 1) */}
          {activeTab === 'notifications' && (
            <div className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-6 animate-in fade-in">
              <h2 className="text-sm font-bold text-white">Notification Preferences</h2>

              <div className="divide-y divide-[#1A2328]">
                {/* Email Notifications */}
                <div className="py-4.5 flex items-center justify-between first:pt-0">
                  <div>
                    <div className="text-xs font-bold text-white">Email Notifications</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Booking confirmations, alerts</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEmailNotifs(!emailNotifs);
                      addToast('Preferences Updated', \`Email notifications \${!emailNotifs ? 'enabled' : 'disabled'}\`, 'info');
                    }}
                    className={\`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer \${
                      emailNotifs ? 'bg-[#00E599]' : 'bg-[#2A353B]'
                    }\`}
                  >
                    <div className={\`w-5 h-5 rounded-full bg-black shadow-md transform transition-transform \${
                      emailNotifs ? 'translate-x-5 bg-black' : 'translate-x-0 bg-white'
                    }\`}></div>
                  </button>
                </div>

                {/* SMS Alerts */}
                <div className="py-4.5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">SMS Alerts</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Urgent operational messages</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSmsAlerts(!smsAlerts);
                      addToast('Preferences Updated', \`SMS alerts \${!smsAlerts ? 'enabled' : 'disabled'}\`, 'info');
                    }}
                    className={\`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer \${
                      smsAlerts ? 'bg-[#00E599]' : 'bg-[#2A353B]'
                    }\`}
                  >
                    <div className={\`w-5 h-5 rounded-full shadow-md transform transition-transform \${
                      smsAlerts ? 'translate-x-5 bg-black' : 'translate-x-0 bg-white'
                    }\`}></div>
                  </button>
                </div>

                {/* Telegram Bot */}
                <div className="py-4.5 flex items-center justify-between last:pb-0">
                  <div>
                    <div className="text-xs font-bold text-white">Telegram Bot</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Real-time order & room alerts</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setTelegramBotNotifs(!telegramBotNotifs);
                      addToast('Preferences Updated', \`Telegram alerts \${!telegramBotNotifs ? 'enabled' : 'disabled'}\`, 'info');
                    }}
                    className={\`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer \${
                      telegramBotNotifs ? 'bg-[#00E599]' : 'bg-[#2A353B]'
                    }\`}
                  >
                    <div className={\`w-5 h-5 rounded-full bg-black shadow-md transform transition-transform \${
                      telegramBotNotifs ? 'translate-x-5 bg-black' : 'translate-x-0 bg-white'
                    }\`}></div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. SECURITY TAB (Matching Image 2) */}
          {activeTab === 'security' && (
            <form onSubmit={handlePasswordUpdate} className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-5 animate-in fade-in">
              <h2 className="text-sm font-bold text-white">Security Settings</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    CURRENT PASSWORD
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    NEW PASSWORD
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 bg-[#151C20] text-xs text-white px-4 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand transition-all cursor-pointer"
                >
                  <Key className="w-4 h-4 stroke-[2.5]" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          )}

          {/* 4. APPEARANCE TAB (Matching Image 3) */}
          {activeTab === 'appearance' && (
            <div className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-6 animate-in fade-in">
              <h2 className="text-sm font-bold text-white">Appearance</h2>

              <div className="space-y-6">
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between pb-4 border-b border-[#1A2328]">
                  <div>
                    <div className="text-xs font-bold text-white">Dark Mode</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Currently active</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setDarkMode(!darkMode);
                      addToast('Theme Preference', 'Dark Luxury Mode is currently locked.', 'info');
                    }}
                    className="w-11 h-6 rounded-full bg-[#00E599] transition-colors relative p-0.5 cursor-pointer"
                  >
                    <div className="w-5 h-5 rounded-full bg-black shadow-md transform translate-x-5"></div>
                  </button>
                </div>

                {/* Accent Color Circles */}
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-3">
                    ACCENT COLOR
                  </label>
                  <div className="flex items-center gap-3">
                    {colors.map(c => {
                      const isSelected = accentColor === c.hex;
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => {
                            setAccentColor(c.hex);
                            addToast('Accent Color Updated', \`\${c.name} selected as primary highlight.\`, 'success');
                          }}
                          className={\`w-7 h-7 rounded-full \${c.bgClass} transition-all transform hover:scale-110 \${
                            isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#12181B] scale-105' : 'opacity-80 hover:opacity-100'
                          }\`}
                          title={c.name}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. INTEGRATIONS TAB (Matching Image 4) */}
          {activeTab === 'integrations' && (
            <div className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-4 animate-in fade-in">
              <h2 className="text-sm font-bold text-white">Connected Integrations</h2>

              <div className="space-y-3">
                {/* Telegram Bot */}
                <div className="p-4 bg-[#151C20] border border-[#202B31] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
                      <Send className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Telegram Bot</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">Real-time alerts</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setTelegramConnected(!telegramConnected);
                      addToast('Integration Status', \`Telegram Bot \${!telegramConnected ? 'Connected' : 'Disconnected'}\`, 'info');
                    }}
                    className={\`px-4 py-1.5 rounded-full text-xs font-bold transition-all \${
                      telegramConnected
                        ? 'bg-[#0D2D20] text-[#00E599] border border-[#14563E]'
                        : 'bg-[#00E599] text-black font-bold'
                    }\`}
                  >
                    {telegramConnected ? 'Connected' : 'Connect'}
                  </button>
                </div>

                {/* KHQR Payment */}
                <div className="p-4 bg-[#151C20] border border-[#202B31] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">KHQR Payment</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">QR payment gateway</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setKhqrConnected(!khqrConnected);
                      addToast('Integration Status', \`KHQR Gateway \${!khqrConnected ? 'Connected' : 'Disconnected'}\`, 'info');
                    }}
                    className={\`px-4 py-1.5 rounded-full text-xs font-bold transition-all \${
                      khqrConnected
                        ? 'bg-[#0D2D20] text-[#00E599] border border-[#14563E]'
                        : 'bg-[#00E599] text-black font-bold'
                    }\`}
                  >
                    {khqrConnected ? 'Connected' : 'Connect'}
                  </button>
                </div>

                {/* Google Calendar */}
                <div className="p-4 bg-[#151C20] border border-[#202B31] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Google Calendar</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">Sync bookings</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCalendarConnected(!calendarConnected);
                      addToast('Integration Status', \`Google Calendar \${!calendarConnected ? 'Connected' : 'Disconnected'}\`, 'success');
                    }}
                    className={\`px-4 py-1.5 rounded-full text-xs font-bold transition-all \${
                      calendarConnected
                        ? 'bg-[#0D2D20] text-[#00E599] border border-[#14563E]'
                        : 'bg-[#00E599] hover:bg-[#00C882] text-black font-bold shadow-glow-brand-sm'
                    }\`}
                  >
                    {calendarConnected ? 'Connected' : 'Connect'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 6. BILLING TAB (Matching Image 5) */}
          {activeTab === 'billing' && (
            <div className="bg-[#12181B] border border-[#1E272C] rounded-3xl p-6 space-y-4 animate-in fade-in">
              <h2 className="text-sm font-bold text-white">Billing & Subscription</h2>

              <div className="p-5 bg-[#0E1A16] border border-[#174B38] rounded-2xl flex items-center justify-between shadow-glow-brand-sm">
                <div>
                  <div className="text-base font-bold text-[#00E599]">MGM Pro Plan</div>
                  <div className="text-xs text-gray-400 mt-0.5">Unlimited rooms · All features</div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-[#00E599]">$149<span className="text-xs text-gray-400 font-normal">/mo</span></div>
                  <div className="text-[11px] text-gray-400 mt-0.5">Next billing: 1 Aug 2026</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
`);

console.log('SettingsView.jsx updated with all 6 sub-pages!');

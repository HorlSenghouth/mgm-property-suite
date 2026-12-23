import React, { useState, useRef, useEffect } from 'react';
import { Search, Radio, Bell, ChevronDown, Check, X, BedDouble, Utensils, User, Database } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProfileDropdown } from './ProfileDropdown';
import { NotificationDrawer } from './NotificationDrawer';

export const Header = () => {
  const { 
    isBotConnected, 
    setIsBotConnected, 
    isProfileMenuOpen, 
    setIsProfileMenuOpen,
    isNotificationOpen,
    setIsNotificationOpen,
    searchQuery,
    setSearchQuery,
    rooms,
    orders,
    customers,
    setSelectedRoomDetail,
    setActiveNav,
    isBackendConnected,
    refreshBackendData
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef(null);

  // Search matches
  const filteredRooms = searchQuery.trim() ? rooms.filter(r => 
    r.number.includes(searchQuery) || 
    r.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.guest && r.guest.toLowerCase().includes(searchQuery.toLowerCase()))
  ) : [];

  const filteredOrders = searchQuery.trim() ? orders.filter(o => 
    o.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.table.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.id.toLowerCase().includes(searchQuery.toLowerCase())
  ) : [];

  const filteredGuests = searchQuery.trim() ? customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  ) : [];

  const hasSearchResults = searchQuery.trim().length > 0 && (filteredRooms.length > 0 || filteredOrders.length > 0 || filteredGuests.length > 0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="h-16 bg-[#0E1315] border-b border-[#1A2328] px-6 flex items-center justify-between relative z-30">
      {/* Left Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#00E599] flex items-center justify-center font-black text-black text-lg shadow-glow-brand-sm">
          M
        </div>
        <div className="flex flex-col">
          <span className="text-white font-bold tracking-wider text-sm leading-tight">MGM</span>
          <span className="text-[9px] font-semibold tracking-widest text-[#7D8F9E] uppercase">PROPERTY SUITE</span>
        </div>
      </div>

      {/* Middle Global Search */}
      <div className="flex-1 max-w-xl mx-8 relative">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
          <input
            ref={searchRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            placeholder="Search guests, rooms, orders..."
            className="w-full h-9 bg-[#13191C] text-xs text-gray-200 placeholder-gray-400 pl-10 pr-9 rounded-full border border-[#212C32] focus:outline-none focus:border-[#00E599]/60 focus:ring-1 focus:ring-[#00E599]/30 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-gray-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Live Search Results Dropdown */}
        {isSearchFocused && hasSearchResults && (
          <div 
            className="absolute left-0 top-11 w-full bg-[#11171A] border border-[#222E34] rounded-2xl shadow-2xl overflow-hidden p-2 z-50 max-h-96 overflow-y-auto custom-scrollbar"
            onMouseDown={(e) => e.preventDefault()}
          >
            {filteredRooms.length > 0 && (
              <div className="mb-2">
                <div className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1 flex items-center gap-1.5">
                  <BedDouble className="w-3 h-3 text-[#00E599]" /> Rooms
                </div>
                {filteredRooms.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setSelectedRoomDetail(r);
                      setIsSearchFocused(false);
                    }}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-[#182329] flex items-center justify-between text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">#{r.number}</span>
                      <span className="text-gray-400">{r.type}</span>
                      {r.guest && <span className="text-gray-400">· {r.guest}</span>}
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${
                      r.status === 'available' ? 'text-[#00E599] bg-[#00E599]/10' :
                      r.status === 'occupied' ? 'text-rose-400 bg-rose-500/10' :
                      r.status === 'reserved' ? 'text-amber-400 bg-amber-500/10' : 'text-gray-400 bg-gray-500/10'
                    }`}>
                      {r.status}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {filteredOrders.length > 0 && (
              <div className="mb-2">
                <div className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1 flex items-center gap-1.5">
                  <Utensils className="w-3 h-3 text-amber-400" /> Restaurant & Kitchen
                </div>
                {filteredOrders.map(o => (
                  <button
                    key={o.id}
                    onClick={() => {
                      setActiveNav('Restaurant Orders');
                      setIsSearchFocused(false);
                    }}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-[#182329] flex items-center justify-between text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-amber-400">{o.id}</span>
                      <span className="text-white">{o.item}</span>
                      <span className="text-gray-400">({o.table})</span>
                    </div>
                    <span className="text-[10px] text-gray-400 capitalize">{o.status}</span>
                  </button>
                ))}
              </div>
            )}

            {filteredGuests.length > 0 && (
              <div>
                <div className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1 flex items-center gap-1.5">
                  <User className="w-3 h-3 text-cyan-400" /> Guests
                </div>
                {filteredGuests.map(g => (
                  <button
                    key={g.id}
                    onClick={() => {
                      setActiveNav('Customers');
                      setIsSearchFocused(false);
                    }}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-[#182329] flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-white">{g.name}</div>
                      <div className="text-[10px] text-gray-400">{g.phone} · {g.email}</div>
                    </div>
                    {g.vip && <span className="text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full font-bold">VIP</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Laravel API Connection Pill */}
        <button
          onClick={() => refreshBackendData(true)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${
            isBackendConnected 
              ? 'bg-[#0b1e2a] border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.2)]' 
              : 'bg-[#221717] border-amber-500/40 text-amber-300'
          }`}
          title="Click to sync data with Laravel backend API"
        >
          <Database className={`w-3.5 h-3.5 ${isBackendConnected ? 'text-cyan-400 animate-pulse' : 'text-amber-400'}`} />
          <span>{isBackendConnected ? 'Laravel 11 Connected' : 'Offline Demo Mode'}</span>
        </button>

        {/* Bot Connected Pill */}
        <button
          onClick={() => setIsBotConnected(!isBotConnected)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all ${
            isBackendConnected ? 'hidden sm:flex' : 'flex'
          } ${
            isBotConnected 
              ? 'bg-[#0A261D] border-[#00E599]/60 text-[#00E599] shadow-glow-brand-sm' 
              : 'bg-[#181D20] border-[#2A363E] text-gray-400'
          }`}
          title="Click to toggle Telegram / WhatsApp Property Bot connection"
        >
          <Radio className={`w-3.5 h-3.5 ${isBotConnected ? 'text-[#00E599] animate-pulse' : 'text-gray-400'}`} />
          <span>{isBotConnected ? 'Bot Connected' : 'Bot Offline'}</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotificationOpen(!isNotificationOpen);
              setIsProfileMenuOpen(false);
            }}
            className="w-9 h-9 rounded-full bg-[#13191C] border border-[#212C32] flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-500 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2 ring-2 ring-[#0E1315]"></span>
          </button>

          <NotificationDrawer 
            isOpen={isNotificationOpen} 
            onClose={() => setIsNotificationOpen(false)} 
          />
        </div>

        {/* Profile Button */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileMenuOpen(!isProfileMenuOpen);
              setIsNotificationOpen(false);
            }}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full bg-[#13191C] border border-[#212C32] hover:border-gray-500 transition-colors cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-[#0E3528] text-[#00E599] font-bold text-xs flex items-center justify-center border border-[#165540]">
              KR
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-xs font-semibold leading-tight">Kin Rothana</span>
              <span className="text-[#00E599] text-[10px] font-medium leading-none">Admin</span>
            </div>
          </button>

          <ProfileDropdown 
            isOpen={isProfileMenuOpen} 
            onClose={() => setIsProfileMenuOpen(false)} 
          />
        </div>
      </div>
    </header>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { User, Calendar, ChevronDown, Check, Sparkles, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RoomCard = ({ room }) => {
  const { updateRoomStatus, setSelectedRoomDetail } = useApp();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return { label: 'Available', bg: 'bg-[#0D2D20]', text: 'text-[#00E599]', border: 'border-[#14563E]' };
      case 'occupied':
        return { label: 'Occupied', bg: 'bg-[#311417]', text: 'text-[#F87171]', border: 'border-[#5C1D24]' };
      case 'reserved':
        return { label: 'Reserved', bg: 'bg-[#2E220D]', text: 'text-[#FBBF24]', border: 'border-[#5B4011]' };
      case 'cleaning':
        return { label: 'Cleaning', bg: 'bg-[#241935]', text: 'text-[#C084FC]', border: 'border-[#4A2B70]' };
      case 'maintenance':
        return { label: 'Maintenance', bg: 'bg-[#1C2329]', text: 'text-[#94A3B8]', border: 'border-[#334155]' };
      default:
        return { label: status, bg: 'bg-[#182025]', text: 'text-gray-300', border: 'border-[#28363E]' };
    }
  };

  const currentBadge = getStatusBadge(room.status);

  return (
    <div 
      className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2C3B43] transition-all group relative"
    >
      {/* Top Card Info & Status Dropdown */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <div 
              onClick={() => setSelectedRoomDetail(room)}
              className="text-base font-bold text-white group-hover:text-[#00E599] transition-colors cursor-pointer"
            >
              #{room.number}
            </div>
            <div className="text-[11px] text-gray-400 mt-0.5">
              {room.type} · Floor {room.floor}
            </div>
          </div>

          {/* Status Dropdown Pill */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsDropdownOpen(!isDropdownOpen);
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition-all ${currentBadge.bg} ${currentBadge.text} ${currentBadge.border}`}
            >
              <span>{currentBadge.label}</span>
              <ChevronDown className="w-3 h-3 opacity-75" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 top-8 w-36 bg-[#11171A] border border-[#222E34] rounded-xl shadow-xl z-30 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                {['available', 'occupied', 'reserved', 'cleaning', 'maintenance'].map(statusOption => {
                  const b = getStatusBadge(statusOption);
                  return (
                    <button
                      key={statusOption}
                      onClick={() => {
                        updateRoomStatus(room.id, statusOption);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs font-medium hover:bg-[#182329] flex items-center justify-between text-gray-300 hover:text-white transition-colors capitalize"
                    >
                      <span className={b.text}>{statusOption}</span>
                      {room.status === statusOption && <Check className="w-3 h-3 text-[#00E599]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Occupant / Guest Details */}
        <div className="mt-3 min-h-[44px] flex flex-col justify-center">
          {room.guest ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white truncate">
                <User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{room.guest}</span>
              </div>
              {room.dates ? (
                <div className="text-[11px] font-medium text-[#00E599] flex items-center gap-1.5 truncate">
                  <Calendar className="w-3 h-3 shrink-0" />
                  <span className="truncate">{room.dates}</span>
                </div>
              ) : (
                <div className="text-[11px] text-gray-500">Dates on file</div>
              )}
            </div>
          ) : (
            <div className="text-xs text-gray-400 font-medium">
              {room.status === 'maintenance' ? (
                <span className="text-gray-400 flex items-center gap-1 text-[11px]">
                  <Wrench className="w-3 h-3" /> Under Maintenance
                </span>
              ) : room.status === 'cleaning' ? (
                <span className="text-purple-400 flex items-center gap-1 text-[11px]">
                  <Sparkles className="w-3 h-3" /> Housekeeping Queue
                </span>
              ) : (
                <span>Vacant</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: Rate / Night */}
      <div className="mt-3 pt-3 border-t border-[#192227] flex items-center justify-between">
        <div className="text-xs font-bold text-[#00E599]">
          ${room.price}<span className="text-gray-400 font-normal text-[10px]">/night</span>
        </div>

        <button
          onClick={() => setSelectedRoomDetail(room)}
          className="text-[11px] text-gray-400 hover:text-white transition-colors"
        >
          View Details →
        </button>
      </div>
    </div>
  );
};

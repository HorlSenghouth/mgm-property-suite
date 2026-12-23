import React, { useEffect, useRef } from 'react';
import { User, Shield, Clock, LogOut, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfileDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null);
  const { setActiveNav, setRoomManagementTab, addToast } = useApp();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={dropdownRef}
      className="absolute right-0 top-14 w-64 bg-[#11171A] border border-[#222E34] rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md animate-in fade-in zoom-in-95 duration-150"
    >
      {/* User Header */}
      <div className="p-4 border-b border-[#1E282D]">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-white">Kin Rothana</div>
        </div>
        <div className="text-xs text-gray-400 mt-0.5">kin.rothana@mgm-hotel.kh</div>
        <div className="mt-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#0C2D22] border border-[#14563E] text-[#00E599] text-[11px] font-medium rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse"></span>
          Admin
        </div>
      </div>

      {/* Menu Options */}
      <div className="py-2">
        <button 
          onClick={() => { setActiveNav('Settings'); onClose(); }}
          className="w-full px-4 py-2.5 text-left text-xs text-gray-300 hover:text-white hover:bg-[#172126] flex items-center gap-3 transition-colors"
        >
          <User className="w-4 h-4 text-gray-400" />
          Profile Settings
        </button>

        <button 
          onClick={() => { setActiveNav('Settings'); onClose(); }}
          className="w-full px-4 py-2.5 text-left text-xs text-gray-300 hover:text-white hover:bg-[#172126] flex items-center gap-3 transition-colors"
        >
          <Shield className="w-4 h-4 text-gray-400" />
          Security
        </button>

        <button 
          onClick={() => { 
            setActiveNav('Room Management'); 
            setRoomManagementTab('logs');
            onClose(); 
          }}
          className="w-full px-4 py-2.5 text-left text-xs text-gray-300 hover:text-white hover:bg-[#172126] flex items-center gap-3 transition-colors"
        >
          <Clock className="w-4 h-4 text-gray-400" />
          Activity Log
        </button>
      </div>

      {/* Sign Out */}
      <div className="p-2 border-t border-[#1E282D]">
        <button 
          onClick={() => {
            addToast('Signed Out', 'You have been safely signed out.', 'info');
            onClose();
          }}
          className="w-full px-3 py-2 text-left text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-[#2A1518] rounded-xl flex items-center gap-2.5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

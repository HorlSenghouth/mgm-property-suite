import React, { useRef, useEffect } from 'react';
import { Bell, CheckCircle, AlertTriangle, Clock, Flame, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const drawerRef = useRef(null);
  const { orders, logs, setActiveNav } = useApp();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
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

  const notifications = [
    { id: 1, title: 'Kitchen Queue Alert', desc: '3 dishes ready for pickup in dining room', time: 'Just now', type: 'order', icon: Flame, iconColor: 'text-amber-400 bg-amber-500/10' },
    { id: 2, title: 'Pending Check-in', desc: 'Sophea Chann scheduled for Deluxe 102', time: '10m ago', type: 'checkin', icon: CheckCircle, iconColor: 'text-[#00E599] bg-[#00E599]/10' },
    { id: 3, title: 'Maintenance Flag', desc: 'Room 304 plumbing inspection pending', time: '1h ago', type: 'maint', icon: AlertTriangle, iconColor: 'text-rose-400 bg-rose-500/10' },
  ];

  return (
    <div 
      ref={drawerRef}
      className="absolute right-14 top-14 w-80 bg-[#11171A] border border-[#222E34] rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md animate-in fade-in zoom-in-95 duration-150"
    >
      <div className="p-3.5 px-4 border-b border-[#1E282D] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#00E599]" />
          <span className="text-xs font-semibold text-white">Notifications</span>
          <span className="px-1.5 py-0.2 text-[10px] bg-[#0C2D22] text-[#00E599] font-bold rounded-full">3</span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="max-h-72 overflow-y-auto divide-y divide-[#1A2328] custom-scrollbar">
        {notifications.map(n => {
          const Icon = n.icon;
          return (
            <div 
              key={n.id} 
              onClick={() => {
                if (n.type === 'order') setActiveNav('Restaurant Orders');
                if (n.type === 'checkin' || n.type === 'maint') setActiveNav('Room Management');
                onClose();
              }}
              className="p-3.5 hover:bg-[#161F24] cursor-pointer transition-colors flex items-start gap-3"
            >
              <div className={`p-2 rounded-xl shrink-0 ${n.iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-white truncate">{n.title}</div>
                <div className="text-[11px] text-gray-400 mt-0.5 leading-snug">{n.desc}</div>
                <div className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {n.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="p-2.5 bg-[#0D1215] text-center border-t border-[#1E282D]">
        <button 
          onClick={onClose}
          className="text-[11px] text-[#00E599] hover:underline font-medium"
        >
          Mark all as read
        </button>
      </div>
    </div>
  );
};

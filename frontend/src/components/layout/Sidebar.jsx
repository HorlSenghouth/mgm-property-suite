import React from 'react';
import { 
  LayoutGrid, 
  DoorClosed, 
  UtensilsCrossed, 
  Boxes, 
  Users, 
  UserCheck, 
  Calculator, 
  Settings, 
  ChevronRight,
  LogOut,
  BedDouble
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar = () => {
  const { activeNav, setActiveNav, addToast } = useApp();

  const navItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'Room Management', label: 'Room Management', icon: BedDouble },
    { id: 'Restaurant Orders', label: 'Restaurant Orders', icon: UtensilsCrossed, badge: 3 },
    { id: 'Inventory', label: 'Inventory', icon: Boxes, badge: 2 },
    { id: 'Staff & Payroll', label: 'Staff & Payroll', icon: Users },
    { id: 'Customers', label: 'Customers', icon: UserCheck, badge: 2 },
    { id: 'Accounting', label: 'Accounting', icon: Calculator },
    { id: 'Settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-60 bg-[#0E1315] border-r border-[#1A2328] flex flex-col justify-between h-[calc(100vh-4rem)] select-none shrink-0">
      {/* Nav List */}
      <div className="p-3 space-y-1.5 overflow-y-auto custom-scrollbar">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                isActive 
                  ? 'bg-[#0E2D22] text-[#00E599] shadow-glow-brand-sm border border-[#14563E]/60' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-[#141B1F]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#00E599]' : 'text-gray-400 group-hover:text-gray-200'}`} />
                <span className={`font-semibold ${isActive ? 'text-[#00E599]' : 'text-gray-300'}`}>
                  {item.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {item.badge !== undefined && (
                  <span className="w-5 h-5 rounded-full bg-[#00E599] text-black font-bold text-[10px] flex items-center justify-center shadow-sm">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 text-[#00E599]" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom User Info Card */}
      <div className="p-3 border-t border-[#1A2328] bg-[#0B0F11]">
        <div className="flex items-center justify-between p-2 rounded-xl bg-[#11171A] border border-[#1C262C]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#0E3528] text-[#00E599] font-bold text-xs flex items-center justify-center border border-[#165540]">
              KR
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-xs font-semibold leading-tight">Kin Rothana</span>
              <span className="text-[#00E599] text-[10px] font-medium leading-none mt-0.5">Admin</span>
            </div>
          </div>

          <button
            onClick={() => addToast('Signed Out', 'You have been safely signed out.', 'info')}
            title="Sign Out"
            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-[#201518] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

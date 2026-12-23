import React from 'react';
import { Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomersView = () => {
  const { customers, addToast, setIsNewBookingOpen } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Customer CRM & Guests</h1>
          <p className="text-xs text-gray-400 mt-1">Guest profiles, VIP membership & reservation history</p>
        </div>

        <button
          onClick={() => setIsNewBookingOpen(true)}
          className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-2 shadow-glow-brand"
        >
          <span>Book for Guest</span>
        </button>
      </div>

      <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[#1A2328] flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Registered Guests</h2>
          <span className="text-xs text-gray-400">Total: {customers.length} Guests</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#0E1315] text-gray-400 uppercase text-[10px] tracking-wider border-b border-[#1A2328]">
              <tr>
                <th className="p-3.5 px-4">Guest Name</th>
                <th className="p-3.5">Tier</th>
                <th className="p-3.5">Contact</th>
                <th className="p-3.5">Total Visits</th>
                <th className="p-3.5">Lifetime Spend</th>
                <th className="p-3.5">Last Stay</th>
                <th className="p-3.5 text-right px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A2328]">
              {customers.map(c => (
                <tr key={c.id} className="hover:bg-[#161F24] transition-colors">
                  <td className="p-3.5 px-4 font-semibold text-white">{c.name}</td>
                  <td className="p-3.5">
                    {c.vip ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1 w-fit">
                        <Crown className="w-3 h-3" /> VIP
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#1C252B] text-gray-300">
                        Regular
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-gray-400">{c.phone} · {c.email}</td>
                  <td className="p-3.5 font-bold text-white">{c.totalVisits} visits</td>
                  <td className="p-3.5 font-bold text-[#00E599]">{c.totalSpent}</td>
                  <td className="p-3.5 text-gray-400">{c.lastRoom}</td>
                  <td className="p-3.5 text-right px-4">
                    <button 
                      onClick={() => addToast('Guest Profile', `Viewing details for ${c.name}`, 'info')}
                      className="text-xs text-[#00E599] hover:underline font-semibold"
                    >
                      View CRM
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

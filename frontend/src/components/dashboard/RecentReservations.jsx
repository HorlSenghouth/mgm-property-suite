import React, { useState } from 'react';
import { BedDouble, Utensils, Eye, Check, Trash2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RecentReservations = () => {
  const { reservations, confirmReservation, cancelReservation, setSelectedReservationDetail } = useApp();
  const [filter, setFilter] = useState('all'); // 'all' | 'rooms' | 'tables'

  const filteredReservations = reservations.filter(r => {
    if (filter === 'rooms') return r.resourceType === 'room';
    if (filter === 'tables') return r.resourceType === 'table';
    return true;
  });

  return (
    <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 space-y-4">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1B2327]">
        <div>
          <h2 className="text-sm font-bold text-white tracking-wide">Recent Reservations</h2>
          <span className="text-xs text-gray-400 font-medium">{filteredReservations.length} records</span>
        </div>

        {/* Filter Pills: [ All ] | [ Rooms ] | [ Tables ] */}
        <div className="flex items-center gap-1.5 bg-[#0D1214] p-1 rounded-xl border border-[#1A2328]">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              filter === 'all'
                ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('rooms')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              filter === 'rooms'
                ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Rooms
          </button>
          <button
            onClick={() => setFilter('tables')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              filter === 'tables'
                ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Tables
          </button>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="text-gray-500 uppercase text-[10px] tracking-wider border-b border-[#1A2328]">
            <tr>
              <th className="py-2.5 px-3">GUEST</th>
              <th className="py-2.5 px-3">RESOURCE</th>
              <th className="py-2.5 px-3">CHECK-IN</th>
              <th className="py-2.5 px-3">CHECK-OUT</th>
              <th className="py-2.5 px-3">PAYMENT</th>
              <th className="py-2.5 px-3">STATUS</th>
              <th className="py-2.5 px-3 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A2328]/60">
            {filteredReservations.map((res) => {
              const isConfirmed = res.status === 'Confirmed';
              const isPending = res.status === 'Pending Deposit';
              const isOverdue = res.status === 'Overdue';

              return (
                <tr key={res.id} className="hover:bg-[#151D21] transition-colors group">
                  {/* Guest */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#0D2D20] text-[#00E599] font-bold text-xs flex items-center justify-center border border-[#14563E] shrink-0">
                        {res.initials}
                      </div>
                      <div>
                        <div className="font-semibold text-white group-hover:text-[#00E599] transition-colors">
                          {res.guest}
                        </div>
                        <div className="text-[11px] text-gray-500 font-normal">
                          {res.phone}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Resource */}
                  <td className="py-3 px-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141B1F] border border-[#202B31] text-gray-300 font-medium text-xs">
                      {res.resourceType === 'room' ? (
                        <BedDouble className="w-3.5 h-3.5 text-gray-400" />
                      ) : (
                        <Utensils className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      <span>{res.resource}</span>
                    </div>
                  </td>

                  {/* Check-In */}
                  <td className="py-3 px-3 text-gray-300 font-medium">
                    {res.checkIn}
                  </td>

                  {/* Check-Out */}
                  <td className="py-3 px-3 text-gray-400">
                    {res.checkOut}
                  </td>

                  {/* Payment */}
                  <td className="py-3 px-3">
                    <div>
                      <div className="font-bold text-[#00E599]">
                        ${res.paid}/${res.total}
                      </div>
                      <div className="text-[10px] text-gray-500 font-medium">
                        {res.paymentMethod}
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-3">
                    {isConfirmed && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0D2D20] text-[#00E599] border border-[#14563E]">
                        Confirmed
                      </span>
                    )}
                    {isPending && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2E220D] text-[#FBBF24] border border-[#5B4011]">
                        Pending Deposit
                      </span>
                    )}
                    {isOverdue && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#311417] text-[#F87171] border border-[#5C1D24]">
                        Overdue
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedReservationDetail(res)}
                        className="px-2.5 py-1 text-xs text-gray-300 hover:text-white bg-[#161F24] hover:bg-[#1E2930] rounded-lg border border-[#232F36] flex items-center gap-1 transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-gray-400" />
                        <span>View</span>
                      </button>

                      {!isConfirmed && (
                        <button
                          onClick={() => confirmReservation(res.id)}
                          className="px-3 py-1 text-xs font-bold text-black bg-[#00E599] hover:bg-[#00C882] rounded-lg shadow-glow-brand-sm flex items-center gap-1 transition-all"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Confirm</span>
                        </button>
                      )}

                      <button
                        onClick={() => cancelReservation(res.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-[#2F1418] rounded-lg transition-colors"
                        title="Void / Cancel Reservation"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

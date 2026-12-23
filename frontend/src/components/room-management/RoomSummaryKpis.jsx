import React from 'react';
import { useApp } from '../../context/AppContext';

export const RoomSummaryKpis = () => {
  const { roomCounts } = useApp();

  const kpis = [
    { label: 'Total', value: roomCounts.total, color: 'text-white' },
    { label: 'Available', value: roomCounts.available, color: 'text-[#00E599]' },
    { label: 'Occupied', value: roomCounts.occupied, color: 'text-[#EF4444]' },
    { label: 'Reserved', value: roomCounts.reserved, color: 'text-[#F59E0B]' },
    { label: 'Cleaning', value: roomCounts.cleaning, color: 'text-[#A855F7]' },
    { label: 'Maint.', value: roomCounts.maint, color: 'text-[#94A3B8]' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {kpis.map((kpi) => (
        <div 
          key={kpi.label}
          className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-3.5 text-center flex flex-col items-center justify-center hover:border-[#27353C] transition-all"
        >
          <div className={`text-2xl font-bold ${kpi.color}`}>
            {kpi.value}
          </div>
          <div className="text-[11px] text-gray-400 font-medium mt-0.5">
            {kpi.label}
          </div>
        </div>
      ))}
    </div>
  );
};

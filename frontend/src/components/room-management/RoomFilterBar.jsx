import React from 'react';

export const RoomFilterBar = ({ 
  statusFilter, 
  setStatusFilter, 
  floorFilter, 
  setFloorFilter 
}) => {
  const statuses = [
    { id: 'all', label: 'All' },
    { id: 'available', label: 'Available' },
    { id: 'occupied', label: 'Occupied' },
    { id: 'reserved', label: 'Reserved' },
    { id: 'cleaning', label: 'Cleaning' },
    { id: 'maintenance', label: 'Maintenance' },
  ];

  const floors = [
    { id: 'all', label: 'All Floors' },
    { id: '1', label: 'Floor 1' },
    { id: '2', label: 'Floor 2' },
    { id: '3', label: 'Floor 3' },
    { id: '4', label: 'Floor 4' },
  ];

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-2">
      {/* Left Status Filters */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#0D1214] p-1 rounded-2xl border border-[#1A2328]">
        {statuses.map(s => {
          const isActive = statusFilter === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setStatusFilter(s.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isActive 
                  ? 'bg-[#00E599] text-black shadow-glow-brand-sm' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-[#151D21]'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Right Floor Filters */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#0D1214] p-1 rounded-2xl border border-[#1A2328]">
        {floors.map(f => {
          const isActive = floorFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFloorFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isActive 
                  ? 'bg-[#00E599] text-black shadow-glow-brand-sm' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-[#151D21]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';

export const RoomStatusGrid = () => {
  const { rooms, setSelectedRoomDetail, roomCounts } = useApp();

  const getStatusBgClass = (status) => {
    switch (status) {
      case 'available':
        return 'bg-[#0E3524] text-[#00E599] border-[#16553B] hover:border-[#00E599]';
      case 'occupied':
        return 'bg-[#3A171B] text-[#F87171] border-[#5E1E26] hover:border-rose-500';
      case 'reserved':
        return 'bg-[#352710] text-[#FBBF24] border-[#634814] hover:border-amber-400';
      case 'cleaning':
        return 'bg-[#291B3D] text-[#C084FC] border-[#512D7E] hover:border-purple-400';
      case 'maintenance':
        return 'bg-[#1D252B] text-[#94A3B8] border-[#313E47] hover:border-gray-400';
      default:
        return 'bg-[#182025] text-gray-400 border-[#253239]';
    }
  };

  return (
    <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 flex flex-col justify-between h-full">
      {/* Header & Legend */}
      <div>
        <h3 className="text-white text-sm font-semibold">Room Status</h3>
        
        {/* Status Legend Pills */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] mt-2">
          <div className="flex items-center gap-1.5 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#00E599]"></span>
            <span>Available ({roomCounts.available})</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
            <span>Occupied ({roomCounts.occupied})</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
            <span>Reserved ({roomCounts.reserved})</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#A855F7]"></span>
            <span>Cleaning ({roomCounts.cleaning})</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="w-2 h-2 rounded-full bg-[#64748B]"></span>
            <span>Maint. ({roomCounts.maint})</span>
          </div>
        </div>
      </div>

      {/* 4x6 Room Map Grid */}
      <div className="mt-4 pt-4 border-t border-[#1B2327]">
        <div className="grid grid-cols-6 gap-2">
          {rooms.slice(0, 24).map((room) => {
            const bgClass = getStatusBgClass(room.status);

            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoomDetail(room)}
                className={`h-10 rounded-xl font-bold text-xs flex items-center justify-center border transition-all transform hover:scale-105 shadow-sm ${bgClass}`}
                title={`Room #${room.number} - ${room.type} (${room.status.toUpperCase()})${room.guest ? ' - ' + room.guest : ''}`}
              >
                {room.number}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RoomSummaryKpis } from '../components/room-management/RoomSummaryKpis';
import { RoomFilterBar } from '../components/room-management/RoomFilterBar';
import { RoomCard } from '../components/room-management/RoomCard';
import { ActivityLogView } from '../components/room-management/ActivityLogView';

export const RoomManagementView = () => {
  const { rooms, setIsAddRoomOpen, roomManagementTab, setRoomManagementTab } = useApp();

  const [statusFilter, setStatusFilter] = useState('all');
  const [floorFilter, setFloorFilter] = useState('all');

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const matchStatus = statusFilter === 'all' || room.status === statusFilter;
      const matchFloor = floorFilter === 'all' || String(room.floor) === floorFilter;
      return matchStatus && matchFloor;
    });
  }, [rooms, statusFilter, floorFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Room Management</h1>
          <p className="text-xs text-gray-400 mt-1">Floor map, status control & checkout</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-[#12181B] p-1 rounded-full border border-[#1E272C]">
            <button
              onClick={() => setRoomManagementTab('grid')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                roomManagementTab === 'grid'
                  ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Room Grid
            </button>
            <button
              onClick={() => setRoomManagementTab('logs')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                roomManagementTab === 'logs'
                  ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Log History
            </button>
          </div>

          <button
            onClick={() => setIsAddRoomOpen(true)}
            className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-1.5 shadow-glow-brand transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Room</span>
          </button>
        </div>
      </div>

      <RoomSummaryKpis />

      {roomManagementTab === 'grid' ? (
        <div className="space-y-4">
          <RoomFilterBar
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            floorFilter={floorFilter}
            setFloorFilter={setFloorFilter}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredRooms.map(room => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="p-12 text-center bg-[#12181B] rounded-2xl border border-[#1E272C] text-gray-400 text-xs">
              No rooms match the selected status or floor filters.
            </div>
          )}
        </div>
      ) : (
        <ActivityLogView />
      )}
    </div>
  );
};

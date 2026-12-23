import React, { useState } from 'react';
import { BedDouble, X, User, Calendar, Phone, Mail, CheckCircle, Clock, Wrench, Sparkles, LogIn, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RoomDetailModal = () => {
  const { selectedRoomDetail, setSelectedRoomDetail, updateRoomStatus, setIsNewBookingOpen } = useApp();

  if (!selectedRoomDetail) return null;

  const room = selectedRoomDetail;

  const handleStatusChange = (newStatus) => {
    updateRoomStatus(room.id, newStatus);
    setSelectedRoomDetail(prev => ({ ...prev, status: newStatus }));
  };

  const handleCheckOut = () => {
    updateRoomStatus(room.id, 'available');
    setSelectedRoomDetail(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center font-bold text-base border border-[#16553B]">
              {room.number}
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">Room #{room.number} Details</h2>
              <p className="text-xs text-gray-400">{room.type} Room · Floor {room.floor} · ${room.price}/night</p>
            </div>
          </div>

          <button 
            onClick={() => setSelectedRoomDetail(null)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {/* Current Status Control */}
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">CHANGE STATUS</label>
            <div className="grid grid-cols-3 gap-2 mt-1.5">
              <button
                onClick={() => handleStatusChange('available')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  room.status === 'available' ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5" />
                Available
              </button>

              <button
                onClick={() => handleStatusChange('occupied')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  room.status === 'occupied' ? 'bg-[#311417] border-rose-500 text-rose-400' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Occupied
              </button>

              <button
                onClick={() => handleStatusChange('reserved')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  room.status === 'reserved' ? 'bg-[#2E220D] border-amber-500 text-amber-400' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Reserved
              </button>

              <button
                onClick={() => handleStatusChange('cleaning')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  room.status === 'cleaning' ? 'bg-[#231838] border-purple-500 text-purple-400' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Cleaning
              </button>

              <button
                onClick={() => handleStatusChange('maintenance')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all col-span-2 ${
                  room.status === 'maintenance' ? 'bg-[#1D252B] border-gray-400 text-gray-300' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                Maintenance
              </button>
            </div>
          </div>

          {/* Occupant / Guest Info */}
          {room.guest ? (
            <div className="p-4 bg-[#0D1214] rounded-2xl border border-[#1E282D] space-y-2">
              <div className="text-[10px] uppercase font-bold text-[#00E599] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Active Guest Details
              </div>
              <div className="text-sm font-bold text-white">{room.guest}</div>
              {room.dates && (
                <div className="text-xs text-[#00E599] flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5" /> {room.dates}
                </div>
              )}
              {room.phone && (
                <div className="text-xs text-gray-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> {room.phone}
                </div>
              )}
              {room.email && (
                <div className="text-xs text-gray-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> {room.email}
                </div>
              )}
              {room.deposit > 0 && (
                <div className="text-xs text-gray-300 pt-1 border-t border-[#1C252A]">
                  Deposit Paid: <span className="text-[#00E599] font-semibold">${room.deposit}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 bg-[#0D1214] rounded-2xl border border-[#1E282D] text-center text-xs text-gray-400">
              <BedDouble className="w-6 h-6 mx-auto mb-1 text-gray-500" />
              This room is currently vacant and ready for new guests.
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            {room.guest ? (
              <button
                onClick={handleCheckOut}
                className="px-5 py-2.5 bg-[#2E1418] hover:bg-[#3D1A1F] text-rose-400 border border-rose-900/60 font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Complete Checkout
              </button>
            ) : (
              <button
                onClick={() => {
                  setSelectedRoomDetail(null);
                  setIsNewBookingOpen(true);
                }}
                className="px-5 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
              >
                <LogIn className="w-4 h-4" />
                Book This Room
              </button>
            )}

            <button
              onClick={() => setSelectedRoomDetail(null)}
              className="px-5 py-2.5 text-xs font-semibold text-gray-400 hover:text-white rounded-xl hover:bg-[#182126]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

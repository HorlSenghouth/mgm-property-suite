import React, { useState } from 'react';
import { Plus, X, BedDouble, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddRoomModal = () => {
  const { isAddRoomOpen, setIsAddRoomOpen, addRoom } = useApp();

  const [number, setNumber] = useState('');
  const [floor, setFloor] = useState('1');
  const [type, setType] = useState('Standard');
  const [price, setPrice] = useState('85');
  const [status, setStatus] = useState('available');
  const [notes, setNotes] = useState('');

  if (!isAddRoomOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!number.trim()) {
      alert('Please provide room number');
      return;
    }
    addRoom({ number, floor, type, price, status, notes });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Add New Room</h2>
              <p className="text-xs text-gray-400">Configure room specifications</p>
            </div>
          </div>

          <button 
            onClick={() => setIsAddRoomOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">ROOM NUMBER</label>
              <input
                type="text"
                required
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="e.g. 501"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">FLOOR</label>
              <select
                value={floor}
                onChange={(e) => setFloor(e.target.value)}
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              >
                <option value="1">Floor 1</option>
                <option value="2">Floor 2</option>
                <option value="3">Floor 3</option>
                <option value="4">Floor 4</option>
                <option value="5">Floor 5 (Penthouse)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">ROOM TYPE</label>
              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  if (e.target.value === 'Standard') setPrice('85');
                  if (e.target.value === 'Deluxe') setPrice('145');
                  if (e.target.value === 'Suite') setPrice('280');
                }}
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              >
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">PRICE / NIGHT ($)</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">INITIAL STATUS</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            >
              <option value="available">Available</option>
              <option value="maintenance">Maintenance</option>
              <option value="cleaning">Cleaning</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">NOTES / AMENITIES</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="King bed, City view, Balcony..."
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsAddRoomOpen(false)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
            >
              <Check className="w-4 h-4" />
              Save Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

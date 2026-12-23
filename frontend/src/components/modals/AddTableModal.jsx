import React, { useState } from 'react';
import { Plus, X, Utensils, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddTableModal = () => {
  const { isAddTableOpen, setIsAddTableOpen, addTable } = useApp();

  const [tableName, setTableName] = useState('');
  const [server, setServer] = useState('Dara');

  if (!isAddTableOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tableName.trim()) {
      alert('Please provide table name/number');
      return;
    }
    addTable({
      name: tableName.toUpperCase(),
      server
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Add Dining Table</h2>
              <p className="text-xs text-gray-400">Configure floor seating station</p>
            </div>
          </div>

          <button 
            onClick={() => setIsAddTableOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">TABLE NUMBER / IDENTIFIER</label>
            <input
              type="text"
              required
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
              placeholder="e.g. T-15 or VIP-02"
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">ASSIGNED SERVER</label>
            <select
              value={server}
              onChange={(e) => setServer(e.target.value)}
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            >
              <option value="Dara">Dara Sok</option>
              <option value="Sophea">Sophea Chann</option>
              <option value="Mony">Mony Pen</option>
              <option value="Lina">Lina Keo</option>
              <option value="Sophal">Sophal Sommelier</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsAddTableOpen(false)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
            >
              <Check className="w-4 h-4" />
              Add Table
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

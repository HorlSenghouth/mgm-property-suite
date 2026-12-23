import React, { useState } from 'react';
import { Boxes, X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddInventoryItemModal = () => {
  const { isAddInventoryOpen, setIsAddInventoryOpen, addInventoryItem } = useApp();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Housekeeping');
  const [qty, setQty] = useState('');
  const [minStock, setMinStock] = useState('');
  const [unitCost, setUnitCost] = useState('');

  if (!isAddInventoryOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !qty) {
      alert('Please fill required item details');
      return;
    }
    const q = Number(qty) || 0;
    const minVal = parseInt(minStock) || 10;
    let status = 'In Stock';
    if (q <= 5) status = 'Critical';
    else if (q <= minVal) status = 'Low Stock';

    addInventoryItem({
      name,
      category,
      qty: q,
      minStock: minStock || '10 units',
      unitCost: Number(unitCost) || 10,
      status,
      maxCap: Math.max(q * 1.5, 50)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Add Inventory Item</h2>
              <p className="text-xs text-gray-400">Add supplies to stock directory</p>
            </div>
          </div>

          <button 
            onClick={() => setIsAddInventoryOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">ITEM NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lavender Bath Foam"
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">CATEGORY</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              >
                <option value="Housekeeping">Housekeeping</option>
                <option value="Toiletries">Toiletries</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Bar">Bar</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">INITIAL QUANTITY</label>
              <input
                type="number"
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="25"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">MIN STOCK</label>
              <input
                type="text"
                value={minStock}
                onChange={(e) => setMinStock(e.target.value)}
                placeholder="15 bottles"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">UNIT COST ($)</label>
              <input
                type="number"
                step="0.1"
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                placeholder="12.5"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsAddInventoryOpen(false)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
            >
              <Check className="w-4 h-4" />
              Save Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

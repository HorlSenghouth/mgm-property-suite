import React, { useState, useMemo } from 'react';
import { Boxes, Plus, Settings as SettingsIcon, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InventoryView = () => {
  const { inventory, setIsAddInventoryOpen, deleteInventoryItem, addToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Housekeeping', 'Toiletries', 'Kitchen', 'Bar'];

  const filteredInventory = useMemo(() => {
    if (selectedCategory === 'All') return inventory;
    return inventory.filter(i => i.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [inventory, selectedCategory]);

  const totalCount = inventory.length;
  const inStockCount = inventory.filter(i => i.status === 'In Stock').length;
  const lowStockCount = inventory.filter(i => i.status === 'Low Stock').length;
  const criticalCount = inventory.filter(i => i.status === 'Critical').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Inventory</h1>
          <p className="text-xs text-gray-400 mt-1">Stock levels & reorder management</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => addToast('Inventory Settings', 'Reorder threshold rules applied.', 'info')}
            className="px-3.5 py-2 rounded-full bg-[#13191C] border border-[#212C32] text-xs font-semibold text-gray-300 hover:text-white flex items-center gap-1.5 transition-all"
          >
            <SettingsIcon className="w-3.5 h-3.5" />
            <span>Manage</span>
          </button>

          <button
            onClick={() => setIsAddInventoryOpen(true)}
            className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-1.5 shadow-glow-brand transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add New Item</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards matching Screenshot 1 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-2xl font-bold text-white">{totalCount}</div>
          <div className="text-xs text-gray-400 mt-1 font-medium">Total Items</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-2xl font-bold text-[#00E599]">{inStockCount}</div>
          <div className="text-xs text-gray-400 mt-1 font-medium">In Stock</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-2xl font-bold text-[#F59E0B]">{lowStockCount}</div>
          <div className="text-xs text-gray-400 mt-1 font-medium">Low Stock</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-2xl font-bold text-[#EF4444]">{criticalCount}</div>
          <div className="text-xs text-gray-400 mt-1 font-medium">Critical</div>
        </div>
      </div>

      {/* Category Filter Pills matching Screenshot 1 */}
      <div className="flex flex-wrap items-center gap-1.5">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-[#00E599] text-black shadow-glow-brand-sm font-bold'
                : 'bg-[#12181B] text-gray-400 hover:text-white border border-[#1E272C]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Inventory Table matching Screenshot 1 */}
      <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="text-gray-500 uppercase text-[10px] tracking-wider border-b border-[#1A2328] bg-[#0E1315]">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">NAME</th>
                <th className="py-3 px-4">CATEGORY</th>
                <th className="py-3 px-4">QTY</th>
                <th className="py-3 px-4">MIN STOCK</th>
                <th className="py-3 px-4">UNIT COST</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A2328]">
              {filteredInventory.map((item) => {
                const isCritical = item.status === 'Critical';
                const isLow = item.status === 'Low Stock';
                const isInStock = item.status === 'In Stock';

                // Bar width calculation
                const percent = Math.min(100, Math.round((item.qty / (item.maxCap || 50)) * 100));

                return (
                  <tr key={item.id} className="hover:bg-[#151D21] transition-colors group">
                    <td className="py-3.5 px-4 text-gray-400 font-mono text-[11px]">{item.id}</td>
                    <td className="py-3.5 px-4 font-semibold text-white group-hover:text-[#00E599] transition-colors">
                      {item.name}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#182126] text-gray-300 border border-[#243138]">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${
                          isCritical ? 'text-[#EF4444]' : isLow ? 'text-[#F59E0B]' : 'text-white'
                        }`}>
                          {item.qty}
                        </span>
                        <div className="w-14 h-1 bg-[#202A30] rounded-full overflow-hidden">
                          <div
                            style={{ width: `${percent}%` }}
                            className={`h-full rounded-full ${
                              isCritical ? 'bg-[#EF4444]' : isLow ? 'bg-[#F59E0B]' : 'bg-[#00E599]'
                            }`}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-400">{item.minStock}</td>
                    <td className="py-3.5 px-4 font-bold text-[#00E599]">${item.unitCost}</td>
                    <td className="py-3.5 px-4">
                      {isInStock && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0D2D20] text-[#00E599] border border-[#14563E]">
                          In Stock
                        </span>
                      )}
                      {isLow && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#2E220D] text-[#FBBF24] border border-[#5B4011]">
                          Low Stock
                        </span>
                      )}
                      {isCritical && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#311417] text-[#F87171] border border-[#5C1D24]">
                          Critical
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => addToast('Edit Stock', `Editing ${item.name}`, 'info')}
                          className="p-1 text-[#00E599] hover:bg-[#0E3524] rounded-lg transition-colors"
                          title="Edit Item"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteInventoryItem(item.id)}
                          className="p-1 text-rose-500 hover:bg-[#2F1418] rounded-lg transition-colors"
                          title="Delete Item"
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
    </div>
  );
};

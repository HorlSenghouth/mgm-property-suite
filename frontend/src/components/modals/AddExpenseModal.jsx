import React, { useState } from 'react';
import { DollarSign, X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddExpenseModal = () => {
  const { isAddExpenseOpen, setIsAddExpenseOpen, addExpense } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Ingredients');
  const [amount, setAmount] = useState('');

  if (!isAddExpenseOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) {
      alert('Please enter expense title and amount');
      return;
    }
    addExpense({
      title,
      category,
      amount: Number(amount),
      date: '05 Jul 2026',
      authorizedBy: 'Kin Rothana'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2A1E0E] text-amber-400 flex items-center justify-center border border-[#593F15]">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Record Expense</h2>
              <p className="text-xs text-gray-400">Log restaurant operating cost</p>
            </div>
          </div>

          <button 
            onClick={() => setIsAddExpenseOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">EXPENSE TITLE / DESCRIPTION</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Organic Dairy & Cheese Delivery"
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
                <option value="Ingredients">Ingredients</option>
                <option value="Bar">Bar & Beverage</option>
                <option value="Kitchen">Kitchen Supplies</option>
                <option value="Utilities">Utilities & Gas</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">AMOUNT ($)</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="250"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsAddExpenseOpen(false)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-amber"
            >
              <Check className="w-4 h-4" />
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

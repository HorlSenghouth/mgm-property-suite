import React, { useState } from 'react';
import { CreditCard, Banknote, Landmark, X, CheckCircle, Receipt } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PayTableModal = () => {
  const { payingTable, setPayingTable, settleTableBill } = useApp();
  const [method, setMethod] = useState('card'); // cash | card | bank

  if (!payingTable) return null;

  const handleSettle = () => {
    settleTableBill(payingTable.id, method);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Settle Bill — {payingTable.name}</h2>
              <p className="text-xs text-gray-400">Server: {payingTable.server}</p>
            </div>
          </div>

          <button 
            onClick={() => setPayingTable(null)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Order Summary */}
          <div className="p-4 bg-[#0D1214] rounded-2xl border border-[#1E272C] space-y-2">
            <div className="text-xs text-gray-400 font-medium">Order Items ({payingTable.items.length})</div>
            <div className="space-y-1 divide-y divide-[#1A2328]">
              {payingTable.items.map((item, idx) => (
                <div key={idx} className="pt-1 flex justify-between text-xs text-gray-300">
                  <span>{item.qty}× {item.name}</span>
                  <span className="font-semibold text-white">${item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[#1F2A30] flex justify-between items-center text-sm font-bold">
              <span className="text-gray-300">Total Payable</span>
              <span className="text-2xl text-[#00E599] font-bold">${payingTable.total}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">PAYMENT METHOD</label>
            <div className="grid grid-cols-3 gap-2 mt-1.5">
              <button
                type="button"
                onClick={() => setMethod('cash')}
                className={`h-12 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                  method === 'cash' ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <Banknote className="w-4 h-4" />
                Cash
              </button>

              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`h-12 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                  method === 'card' ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Card / POS
              </button>

              <button
                type="button"
                onClick={() => setMethod('bank')}
                className={`h-12 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                  method === 'bank' ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]' : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                }`}
              >
                <Landmark className="w-4 h-4" />
                Bank Transfer
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setPayingTable(null)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              onClick={handleSettle}
              className="px-6 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
            >
              <CheckCircle className="w-4 h-4" />
              Complete Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

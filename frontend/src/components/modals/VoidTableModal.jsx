import React, { useState } from 'react';
import { AlertTriangle, X, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const VoidTableModal = () => {
  const { voidingTable, setVoidingTable, voidTableOrder } = useApp();
  const [reason, setReason] = useState('Customer changed mind');

  if (!voidingTable) return null;

  const handleConfirmVoid = () => {
    voidTableOrder(voidingTable.id, reason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2E1618] text-rose-400 flex items-center justify-center border border-[#581C23]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Void Order — {voidingTable.name}</h2>
              <p className="text-xs text-gray-400">Total bill: ${voidingTable.total}</p>
            </div>
          </div>

          <button 
            onClick={() => setVoidingTable(null)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">REASON FOR VOID</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-rose-500"
            >
              <option value="Customer changed mind">Customer changed mind</option>
              <option value="Duplicate order mistakenly entered">Duplicate order mistakenly entered</option>
              <option value="Kitchen out of ingredients">Kitchen out of ingredients</option>
              <option value="Billing correction / Guest moved table">Billing correction / Guest moved table</option>
              <option value="Manager authorized void">Manager authorized void</option>
            </select>
          </div>

          <div className="p-3 bg-[#201518] rounded-xl border border-rose-900/40 text-xs text-rose-300">
            This action will cancel active kitchen tickets for this table and log a record to the Void Audit Log.
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setVoidingTable(null)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              onClick={handleConfirmVoid}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Confirm Void
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

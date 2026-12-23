import React from 'react';
import { Flame, Check, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const KitchenQueue = () => {
  const { orders, toggleOrderStatus, setSelectedOrder } = useApp();

  return (
    <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1B2327]">
        <div>
          <h3 className="text-white text-sm font-semibold">Kitchen Queue</h3>
          <p className="text-xs text-gray-400 mt-0.5">Live order feed</p>
        </div>

        {/* Live Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2A1D0B] border border-[#5E3F13] text-amber-400 text-[11px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          Live
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-2 mt-3 overflow-y-auto max-h-[290px] pr-1 custom-scrollbar">
        {orders.map((order) => {
          const isReady = order.status === 'ready';

          return (
            <div
              key={order.id}
              onClick={() => toggleOrderStatus(order.id)}
              className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer group ${
                isReady 
                  ? 'bg-[#0E241D] border-[#174D38] hover:border-[#00E599]' 
                  : 'bg-[#151D21] border-[#222E34] hover:border-[#34444D]'
              }`}
              title="Click to advance status (Cooking -> Ready -> Served)"
            >
              {/* Left Item Info */}
              <div className="flex items-center gap-3">
                {isReady ? (
                  <div className="w-7 h-7 rounded-full bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
                    <Check className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#2C1D0F] text-amber-400 flex items-center justify-center border border-[#523819]">
                    <Flame className="w-4 h-4 text-amber-400" />
                  </div>
                )}

                <div>
                  <div className="text-xs font-semibold text-white group-hover:text-[#00E599] transition-colors">
                    {order.item}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-0.5">
                    {order.id} · {order.table}
                  </div>
                </div>
              </div>

              {/* Right Status Badge / Timer */}
              <div>
                {isReady ? (
                  <span className="px-3 py-1 bg-[#00E599] text-black font-bold text-xs rounded-full shadow-sm">
                    Ready
                  </span>
                ) : (
                  <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold px-2 py-0.5 rounded-lg bg-[#271C0F]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{order.time}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

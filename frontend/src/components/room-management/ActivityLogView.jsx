import React from 'react';
import { CheckCircle2, DoorOpen, Clock, Wrench, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ActivityLogView = () => {
  const { logs } = useApp();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white px-1">Activity Log History</h3>

      <div className="space-y-2.5">
        {logs.map((log) => {
          const isCheckin = log.iconType === 'checkin';
          const isCheckout = log.iconType === 'checkout';
          const isMaint = log.iconType === 'maint';

          return (
            <div
              key={log.id}
              className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-3.5 px-4 flex items-center justify-between hover:border-[#28363E] transition-all"
            >
              <div className="flex items-center gap-3.5">
                {/* Icon Circle */}
                {isCheckin ? (
                  <div className="w-7 h-7 rounded-full bg-[#2E1E0F] text-amber-400 flex items-center justify-center border border-[#5E3F17]">
                    <DoorOpen className="w-3.5 h-3.5" />
                  </div>
                ) : isCheckout ? (
                  <div className="w-7 h-7 rounded-full bg-[#1C252B] text-gray-300 flex items-center justify-center border border-[#303E48]">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                ) : isMaint ? (
                  <div className="w-7 h-7 rounded-full bg-[#201824] text-purple-400 flex items-center justify-center border border-[#482E55]">
                    <Wrench className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                )}

                {/* Content */}
                <div>
                  <div className={`text-xs font-semibold ${
                    isCheckin ? 'text-amber-400' : 'text-[#00E599]'
                  }`}>
                    {log.title}
                  </div>
                  <div className="text-xs text-gray-300 mt-0.5 font-medium">
                    {log.description}
                  </div>
                </div>
              </div>

              {/* Timestamp */}
              <div className="text-[11px] text-gray-400 font-medium">
                {log.timestamp}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

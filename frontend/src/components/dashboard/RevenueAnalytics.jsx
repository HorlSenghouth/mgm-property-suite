import React, { useState } from 'react';
import { revenueAnalyticsData } from '../../data/initialData';

export const RevenueAnalytics = () => {
  const [hoveredMonth, setHoveredMonth] = useState(null);
  const maxVal = 90000;

  return (
    <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 flex flex-col justify-between h-full">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-white text-sm font-semibold">Revenue Analytics</h3>
            <p className="text-xs text-gray-400 mt-0.5">Income vs Expenses · 2026</p>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-gray-300">
              <span className="w-2 h-2 rounded-full bg-[#00E599]"></span>
              <span>Income</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="w-2 h-2 rounded-full bg-[#3B474D]"></span>
              <span>Expenses</span>
            </div>
          </div>
        </div>

        {/* Hovered Month Info Banner */}
        <div className="h-6 mt-2">
          {hoveredMonth ? (
            <div className="text-[11px] flex items-center gap-3 text-gray-300 animate-in fade-in">
              <span className="font-bold text-white">{hoveredMonth.month} 2026:</span>
              <span className="text-[#00E599]">Income: $${hoveredMonth.income.toLocaleString()}</span>
              <span className="text-gray-400">Expenses: $${hoveredMonth.expenses.toLocaleString()}</span>
              <span className="text-emerald-400 font-semibold">Net: +$${(hoveredMonth.income - hoveredMonth.expenses).toLocaleString()}</span>
            </div>
          ) : (
            <div className="text-[11px] text-gray-500">Hover over any month bar to inspect breakdown</div>
          )}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="mt-4 pt-6 pb-2 border-t border-[#1B2327]">
        <div className="flex items-end justify-between gap-3 h-48 px-2">
          {revenueAnalyticsData.map((item) => {
            const incomeHeight = (item.income / maxVal) * 100;
            const expenseHeight = (item.expenses / maxVal) * 100;
            const isHovered = hoveredMonth?.month === item.month;

            return (
              <div 
                key={item.month}
                onMouseEnter={() => setHoveredMonth(item)}
                onMouseLeave={() => setHoveredMonth(null)}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
              >
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  {/* Income bar (green) */}
                  <div 
                    style={{ height: `${incomeHeight}%` }}
                    className={`w-2.5 sm:w-3.5 rounded-t-md transition-all duration-300 ${
                      isHovered 
                        ? 'bg-[#00E599] shadow-glow-brand' 
                        : 'bg-[#1C4E3D] group-hover:bg-[#00E599]'
                    }`}
                  ></div>

                  {/* Expense bar (gray) */}
                  <div 
                    style={{ height: `${expenseHeight}%` }}
                    className={`w-2.5 sm:w-3.5 rounded-t-md transition-all duration-300 ${
                      isHovered 
                        ? 'bg-[#55656E]' 
                        : 'bg-[#263137] group-hover:bg-[#415057]'
                    }`}
                  ></div>
                </div>

                <span className={`text-[11px] font-medium transition-colors ${
                  isHovered ? 'text-[#00E599] font-bold' : 'text-gray-400 group-hover:text-gray-200'
                }`}>
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AccountingView = () => {
  const { dashboardMetrics, addToast } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Accounting & Financials</h1>
          <p className="text-xs text-gray-400 mt-1">Cashflow statements, revenue breakdowns & invoices</p>
        </div>

        <button
          onClick={() => addToast('Financial Report Exported', 'CSV statement downloaded successfully.', 'success')}
          className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-2 shadow-glow-brand"
        >
          <Download className="w-4 h-4" />
          <span>Export P&L Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400">Total Monthly Revenue</div>
          <div className="text-2xl font-bold text-white mt-1">{dashboardMetrics.revenue}</div>
          <div className="text-xs text-[#00E599] mt-1 flex items-center gap-1 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12.4% vs last month
          </div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400">Operating Expenses</div>
          <div className="text-2xl font-bold text-white mt-1">$38,500</div>
          <div className="text-xs text-gray-400 mt-1">Payroll, utilities & F&B costs</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400">Net Operating Profit</div>
          <div className="text-2xl font-bold text-[#00E599] mt-1">$33,900</div>
          <div className="text-xs text-[#00E599] mt-1 font-semibold">46.8% Profit Margin</div>
        </div>
      </div>
    </div>
  );
};

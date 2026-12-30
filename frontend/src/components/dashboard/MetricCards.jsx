import React from "react";
import { TrendingUp, AlertCircle, Clock, DollarSign } from "lucide-react";
import { useApp } from "../../context/AppContext";

export const MetricCards = () => {
  const { dashboardMetrics, setActiveNav, setRoomManagementTab } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Revenue */}
      <div
        onClick={() => setActiveNav("Accounting")}
        className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 hover:border-[#2B3B44] transition-all cursor-pointer group">
        <div className="text-gray-400 text-xs font-medium">Total Revenue</div>
        <div className="text-2xl font-bold text-white mt-1 group-hover:text-[#00E599] transition-colors">
          {dashboardMetrics.revenue}
        </div>
        <div className="flex items-center gap-1 text-[#00E599] text-xs font-semibold mt-2">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>{dashboardMetrics.revenueGrowth}</span>
        </div>
      </div>

      {/* 2. Occupied Rooms */}
      <div
        onClick={() => {
          setActiveNav("Room Management");
          setRoomManagementTab("grid");
        }}
        className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 hover:border-[#2B3B44] transition-all cursor-pointer group">
        <div className="text-gray-400 text-xs font-medium">Occupied Rooms</div>
        <div className="text-2xl font-bold text-white mt-1 group-hover:text-[#00E599] transition-colors">
          {dashboardMetrics.occupied}
        </div>
        <div className="flex items-center gap-1 text-[#00E599] text-xs font-semibold mt-2">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>{dashboardMetrics.occupancyPercentage}</span>
        </div>
      </div>

      {/* 3. Active Orders */}
      <div
        onClick={() => setActiveNav("Restaurant Orders")}
        className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 hover:border-[#2B3B44] transition-all cursor-pointer group">
        <div className="text-gray-400 text-xs font-medium">Active Orders</div>
        <div className="text-2xl font-bold text-white mt-1 group-hover:text-[#00E599] transition-colors">
          {dashboardMetrics.activeOrders}
        </div>
        <div className="flex items-center gap-1 text-gray-400 text-xs font-medium mt-2">
          <span>{dashboardMetrics.readyOrdersText}</span>
        </div>
      </div>

      {/* 4. Pending Payments */}
      <div
        onClick={() => {
          setActiveNav("Room Management");
          setRoomManagementTab("grid");
        }}
        className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 hover:border-rose-900/50 transition-all cursor-pointer group">
        <div className="text-gray-400 text-xs font-medium">
          Pending Payments
        </div>
        <div className="text-2xl font-bold text-white mt-1 group-hover:text-rose-400 transition-colors">
          {dashboardMetrics.pendingPayments}
        </div>
        <div className="flex items-center gap-1 text-rose-400 text-xs font-medium mt-2">
          <TrendingUp className="w-3.5 h-3.5 rotate-90" />
          <span>{dashboardMetrics.pendingAlert}</span>
        </div>
      </div>
    </div>
  );
};

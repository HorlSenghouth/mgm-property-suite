import React from "react";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import { MetricCards } from "../components/dashboard/MetricCards";
import { RevenueAnalytics } from "../components/dashboard/RevenueAnalytics";
import { RoomStatusGrid } from "../components/dashboard/RoomStatusGrid";
import { KitchenQueue } from "../components/dashboard/KitchenQueue";
import { RecentReservations } from "../components/dashboard/RecentReservations";

export const DashboardView = () => {
  const { setIsNewBookingOpen } = useApp();

  return (
    <div className="space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Saturday, 5 July 2026 · Phnom Penh
          </p>
        </div>

        {/* + New Booking Button */}
        <button
          onClick={() => setIsNewBookingOpen(true)}
          className="px-5 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center justify-center gap-2 shadow-glow-brand transition-all cursor-pointer transform hover:scale-[1.02]">
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Booking</span>
        </button>
      </div>

      {/* 4 Metric Cards */}
      <MetricCards />

      {/* 3 Column Analytics & Operation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-[380px]">
        {/* Left: Revenue Analytics */}
        <div className="h-full">
          <RevenueAnalytics />
        </div>

        {/* Middle: Room Status */}
        <div className="h-full">
          <RoomStatusGrid />
        </div>

        {/* Right: Kitchen Queue */}
        <div className="h-full">
          <KitchenQueue />
        </div>
      </div>

      {/* Recent Reservations Table (Matching Screenshot 1) */}
      <div>
        <RecentReservations />
      </div>
    </div>
  );
};

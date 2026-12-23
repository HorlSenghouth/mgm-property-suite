import React from 'react';
import { useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/layout/ToastContainer';

import { DashboardView } from './views/DashboardView';
import { RoomManagementView } from './views/RoomManagementView';
import { RestaurantOrdersView } from './views/RestaurantOrdersView';
import { InventoryView } from './views/InventoryView';
import { StaffPayrollView } from './views/StaffPayrollView';
import { CustomersView } from './views/CustomersView';
import { AccountingView } from './views/AccountingView';
import { SettingsView } from './views/SettingsView';

import { NewBookingModal } from './components/modals/NewBookingModal';
import { AddRoomModal } from './components/modals/AddRoomModal';
import { RoomDetailModal } from './components/modals/RoomDetailModal';
import { AddMenuItemModal } from './components/modals/AddMenuItemModal';
import { AddTableModal } from './components/modals/AddTableModal';
import { PayTableModal } from './components/modals/PayTableModal';
import { VoidTableModal } from './components/modals/VoidTableModal';
import { AddExpenseModal } from './components/modals/AddExpenseModal';
import { AddInventoryItemModal } from './components/modals/AddInventoryItemModal';
import { AddStaffModal } from './components/modals/AddStaffModal';
import { ReservationDetailModal } from './components/modals/ReservationDetailModal';

export const AppContent = () => {
  const { activeNav } = useApp();

  const renderActiveView = () => {
    switch (activeNav) {
      case 'Dashboard':
        return <DashboardView />;
      case 'Room Management':
        return <RoomManagementView />;
      case 'Restaurant Orders':
        return <RestaurantOrdersView />;
      case 'Inventory':
        return <InventoryView />;
      case 'Staff & Payroll':
        return <StaffPayrollView />;
      case 'Customers':
        return <CustomersView />;
      case 'Accounting':
        return <AccountingView />;
      case 'Settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#0A0E10] text-gray-100 overflow-hidden font-sans select-none">
      {/* Top Header */}
      <Header />

      {/* Main Workspace: Sidebar + Dynamic Content View */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        {/* Dynamic View Container */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#0A0E10] custom-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Overlays and Modals */}
      <NewBookingModal />
      <AddRoomModal />
      <RoomDetailModal />
      <AddMenuItemModal />
      <AddTableModal />
      <PayTableModal />
      <VoidTableModal />
      <AddExpenseModal />
      <AddInventoryItemModal />
      <AddStaffModal />
      <ReservationDetailModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return <AppContent />;
}

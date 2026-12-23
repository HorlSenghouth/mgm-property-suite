<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\Reservation;
use App\Models\RestaurantOrder;
use App\Models\KitchenCard;
use App\Models\ActivityLog;
use App\Models\Customer;
use App\Models\Expense;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function summary()
    {
        $rooms = Room::all();
        $totalRooms = $rooms->count();
        $availableRooms = $rooms->where('status', 'available')->count();
        $occupiedRooms = $rooms->where('status', 'occupied')->count();
        $reservedRooms = $rooms->where('status', 'reserved')->count();
        $cleaningRooms = $rooms->where('status', 'cleaning')->count();
        $maintenanceRooms = $rooms->where('status', 'maintenance')->count();

        $occupancyPercentage = $totalRooms > 0 ? round(($occupiedRooms / $totalRooms) * 100) : 0;

        $reservations = Reservation::all();
        $confirmedResRevenue = $reservations->where('status', 'Confirmed')->sum('paid');
        $totalRevenue = 72400 + $confirmedResRevenue;

        $activeKitchenCards = KitchenCard::count();
        $orders = RestaurantOrder::all();
        $readyOrdersCount = $orders->where('status', 'ready')->count();
        $pendingPaymentsCount = $reservations->where('status', '!=', 'Confirmed')->count();

        $recentLogs = ActivityLog::orderBy('created_at', 'desc')->take(6)->get();
        $recentReservations = Reservation::orderBy('created_at', 'desc')->take(6)->get();

        $monthlyAnalytics = [
            ['month' => 'Jan', 'income' => 48000, 'expenses' => 28000],
            ['month' => 'Feb', 'income' => 54000, 'expenses' => 31000],
            ['month' => 'Mar', 'income' => 61000, 'expenses' => 34000],
            ['month' => 'Apr', 'income' => 59000, 'expenses' => 33000],
            ['month' => 'May', 'income' => 67000, 'expenses' => 36000],
            ['month' => 'Jun', 'income' => 78000, 'expenses' => 41000],
            ['month' => 'Jul', 'income' => 72400, 'expenses' => 38500],
        ];

        return response()->json([
            'metrics' => [
                'revenue' => '$' . number_format($totalRevenue),
                'revenueGrowth' => '+12.4% This month',
                'occupied' => "{$occupiedRooms}/{$totalRooms}",
                'occupancyPercentage' => "{$occupancyPercentage}% Occupancy",
                'activeOrders' => $activeKitchenCards,
                'readyOrdersText' => "{$readyOrdersCount} ready Kitchen queue",
                'pendingPayments' => $pendingPaymentsCount,
                'pendingPaymentsText' => "{$pendingPaymentsCount} Overdue/Pending Check-in",
            ],
            'roomCounts' => [
                'total' => $totalRooms,
                'available' => $availableRooms,
                'occupied' => $occupiedRooms,
                'reserved' => $reservedRooms,
                'cleaning' => $cleaningRooms,
                'maintenance' => $maintenanceRooms,
            ],
            'recentLogs' => $recentLogs,
            'recentReservations' => $recentReservations,
            'revenueAnalytics' => $monthlyAnalytics,
        ]);
    }
}
